import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { Invoice } from "@/hooks/useInvoices";

export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatINR(value: number, alwaysDecimals = true): string {
  const rounded = roundCurrency(value);
  return rounded.toLocaleString("en-IN", {
    minimumFractionDigits: alwaysDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Returns total cumulative payments already recorded against a quotation across
 * Advance Receipts, Full Payment Receipts, and any payments recorded on GST Invoices.
 */
export function getQuotationPaidAmount(
  quotationId: string,
  invoices: Invoice[],
  excludeInvoiceId?: string
): number {
  const total = invoices
    .filter((inv) => inv.quotationId === quotationId && inv.id !== excludeInvoiceId)
    .reduce((sum, inv) => {
      if (inv.type === "Advance Receipt" || inv.type === "Full Payment Receipt") {
        return sum + (Number(inv.amount) || 0);
      }
      if (inv.type === "GST Invoice") {
        if (typeof inv.currentPaymentAmount === "number") {
          return sum + inv.currentPaymentAmount;
        }
        if (inv.status === "Paid") {
          const prior = Number(inv.previousPaidAmount) || 0;
          const received = typeof inv.amountReceived === "number" ? inv.amountReceived : Number(inv.amount) || 0;
          return sum + Math.max(0, received - prior);
        }
      }
      return sum;
    }, 0);

  return roundCurrency(total);
}

/**
 * Resolves consistent billing figures for any saved Invoice (including legacy records).
 */
export function resolveInvoicePaymentSummary(
  invoice: Invoice,
  quotationPrice: number,
  allInvoices: Invoice[]
) {
  const hasSnapshot =
    typeof invoice.totalBillAmount === "number" &&
    typeof invoice.amountReceived === "number" &&
    typeof invoice.remainingAmount === "number";

  if (hasSnapshot) {
    const totalBillAmount = roundCurrency(invoice.totalBillAmount!);
    const amountReceived = roundCurrency(invoice.amountReceived!);
    const remainingAmount = Math.max(0, roundCurrency(invoice.remainingAmount!));
    const previousPaidAmount = roundCurrency(invoice.previousPaidAmount ?? 0);
    const currentPaymentAmount = roundCurrency(
      invoice.currentPaymentAmount ??
        (invoice.type === "GST Invoice"
          ? Math.max(0, amountReceived - previousPaidAmount)
          : invoice.amount)
    );

    return {
      totalBillAmount,
      previousPaidAmount,
      currentPaymentAmount,
      amountReceived,
      remainingAmount,
    };
  }

  // Fallback for legacy invoices stored before snapshot fields existed
  const totalBillAmount = roundCurrency(
    invoice.type === "GST Invoice" ? invoice.amount || quotationPrice : quotationPrice || invoice.amount
  );

  if (invoice.type === "Advance Receipt") {
    const currentPaymentAmount = roundCurrency(invoice.amount || 0);
    const amountReceived = currentPaymentAmount;
    const remainingAmount = Math.max(0, roundCurrency(totalBillAmount - amountReceived));
    return {
      totalBillAmount,
      previousPaidAmount: 0,
      currentPaymentAmount,
      amountReceived,
      remainingAmount,
    };
  }

  if (invoice.type === "Full Payment Receipt") {
    const currentPaymentAmount = roundCurrency(invoice.amount || 0);
    const previousPaidAmount = roundCurrency(invoice.previousPaidAmount || 0);
    const amountReceived = roundCurrency(previousPaidAmount + currentPaymentAmount);
    const remainingAmount = Math.max(0, roundCurrency(totalBillAmount - amountReceived));
    return {
      totalBillAmount,
      previousPaidAmount,
      currentPaymentAmount,
      amountReceived,
      remainingAmount,
    };
  }

  // Legacy GST Invoice
  const priorReceipts = invoice.quotationId
    ? allInvoices
        .filter(
          (i) =>
            i.quotationId === invoice.quotationId &&
            i.id !== invoice.id &&
            (i.type === "Advance Receipt" || i.type === "Full Payment Receipt")
        )
        .reduce((sum, i) => sum + (Number(i.amount) || 0), 0)
    : 0;

  const previousPaidAmount = roundCurrency(priorReceipts);
  const amountReceived =
    invoice.status === "Paid" ? Math.max(totalBillAmount, previousPaidAmount) : previousPaidAmount;
  const currentPaymentAmount =
    invoice.status === "Paid" ? Math.max(0, roundCurrency(amountReceived - previousPaidAmount)) : 0;
  const remainingAmount = Math.max(0, roundCurrency(totalBillAmount - amountReceived));

  return {
    totalBillAmount,
    previousPaidAmount,
    currentPaymentAmount,
    amountReceived,
    remainingAmount,
  };
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll("img"));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => {
            img.removeEventListener("load", done);
            img.removeEventListener("error", done);
            resolve();
          };
          img.addEventListener("load", done);
          img.addEventListener("error", done);
          setTimeout(done, 2500);
        })
    )
  );
}

/**
 * Captures an offscreen A4 DOM element via html2canvas and downloads it as an A4 PDF.
 */
export async function generateBillingPdf(element: HTMLElement, filename: string): Promise<void> {
  const originalDisplay = element.style.display;
  const originalPosition = element.style.position;
  const originalLeft = element.style.left;
  const originalTop = element.style.top;
  const originalWidth = element.style.width;

  element.style.display = "block";
  element.style.position = "absolute";
  element.style.left = "-9999px";
  element.style.top = "0";
  element.style.width = "794px";

  try {
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    await waitForImages(element);

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: 794,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let imgWidth = pageWidth;
    let imgHeight = (canvas.height * imgWidth) / canvas.width;

    if (imgHeight > pageHeight) {
      const scale = pageHeight / imgHeight;
      imgHeight = pageHeight;
      imgWidth = imgWidth * scale;
    }

    const xOffset = (pageWidth - imgWidth) / 2;
    pdf.addImage(imgData, "PNG", xOffset, 0, imgWidth, imgHeight);
    pdf.save(`${filename}.pdf`);
  } finally {
    element.style.position = originalPosition;
    element.style.left = originalLeft;
    element.style.top = originalTop;
    element.style.width = originalWidth;
    element.style.display = originalDisplay || "none";
  }
}
