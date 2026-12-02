"use client";

import { format } from "date-fns";
import { Invoice, useInvoices } from "@/hooks/useInvoices";
import { Quotation } from "@/hooks/useQuotations";
import { useEnquiries } from "@/hooks/useEnquiries";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, useRef, useEffect } from "react";
import { BillingPdfTemplate } from "./BillingPdfTemplate";
import { formatINR, generateBillingPdf, resolveInvoicePaymentSummary } from "@/lib/billingPdf";
import { getCachedLuxuryFramePng } from "@/lib/luxuryPdfArtwork";

interface InvoicesTableProps {
  invoices: Invoice[];
  quotations: Quotation[];
  loading: boolean;
  type: string;
}

export function InvoicesTable({ invoices, quotations, loading, type }: InvoicesTableProps) {
  const { invoices: allInvoices, deleteInvoice } = useInvoices();
  const { enquiries } = useEnquiries();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getCachedLuxuryFramePng();
  }, []);

  useEffect(() => {
    if (!downloadingId || !selectedInvoice || !selectedQuotation) return;

    let cancelled = false;
    const run = async () => {
      try {
        await getCachedLuxuryFramePng();
        await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
        if (cancelled || !printRef.current) return;
        await generateBillingPdf(printRef.current, selectedInvoice.invoiceNumber);
        if (!cancelled) {
          toast.success("Downloaded successfully");
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          toast.error("Failed to download PDF");
        }
      } finally {
        if (!cancelled) {
          setDownloadingId(null);
        }
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [downloadingId, selectedInvoice, selectedQuotation]);

  const handleDownload = (invoice: Invoice) => {
    const quote = quotations.find((q) => q.id === invoice.quotationId);
    if (!quote) {
      toast.error("Could not find original quotation details for this invoice.");
      return;
    }

    setSelectedInvoice(invoice);
    setSelectedQuotation(quote);
    setDownloadingId(invoice.id);
  };

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        `Are you absolutely sure you want to delete this ${type.toLowerCase()}? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await deleteInvoice(id);
      toast.success(`${type} deleted successfully`);
    } catch (error) {
      toast.error(`Failed to delete ${type.toLowerCase()}`);
    }
  };

  if (loading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className="flex h-48 w-full items-center justify-center text-muted-foreground">
        No {type.toLowerCase()}s found.
      </div>
    );
  }

  const selectedEnquiry = selectedQuotation
    ? enquiries.find((e) => e.id === selectedQuotation.enquiryId)
    : undefined;

  const selectedSummary =
    selectedInvoice && selectedQuotation
      ? resolveInvoicePaymentSummary(selectedInvoice, selectedQuotation.price, allInvoices)
      : null;

  const selectedDateLabel = selectedInvoice
    ? format(
        selectedInvoice.createdAt?.toDate
          ? selectedInvoice.createdAt.toDate()
          : new Date(selectedInvoice.createdAt),
        "dd-MM-yyyy"
      )
    : "";

  return (
    <>
      <div className="p-4 border-b border-border">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          {type === "Full Payment Receipt" ? "Total Bill Paid Receipts" : `${type}s`}
        </h2>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="font-medium">Invoice #</TableHead>
            <TableHead className="font-medium">Customer</TableHead>
            <TableHead className="font-medium">Date</TableHead>
            <TableHead className="font-medium">Status</TableHead>
            <TableHead className="font-medium">Received / Remaining</TableHead>
            <TableHead className="font-medium text-right">Amount</TableHead>
            <TableHead className="font-medium text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => {
            const date = invoice.createdAt?.toDate
              ? invoice.createdAt.toDate()
              : new Date(invoice.createdAt);
            const quote = quotations.find((q) => q.id === invoice.quotationId);
            const summary = resolveInvoicePaymentSummary(
              invoice,
              quote?.price ?? invoice.amount,
              allInvoices
            );
            const isPaidInFull = summary.remainingAmount === 0;

            return (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium text-primary">{invoice.invoiceNumber}</TableCell>
                <TableCell>
                  <div className="font-medium">{invoice.customerName || "Customer"}</div>
                </TableCell>
                <TableCell className="text-muted-foreground">{format(date, "d MMM yyyy")}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      isPaidInFull || invoice.status === "Paid"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {isPaidInFull ? "Paid in Full" : invoice.status}
                  </span>
                </TableCell>
                <TableCell className="text-xs">
                  <div className="text-emerald-700 font-medium">
                    Received: ₹{formatINR(summary.amountReceived, false)}
                  </div>
                  <div
                    className={
                      summary.remainingAmount > 0 ? "text-red-700 font-medium" : "text-muted-foreground"
                    }
                  >
                    Remaining: ₹{formatINR(summary.remainingAmount, false)}
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">
                  ₹{invoice.amount.toLocaleString("en-IN")}
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDownload(invoice)}
                    disabled={downloadingId === invoice.id}
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    {downloadingId === invoice.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(invoice.id)}
                    className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {selectedInvoice && selectedQuotation && selectedSummary && (
        <BillingPdfTemplate
          ref={printRef}
          documentType={selectedInvoice.type}
          invoiceNumber={selectedInvoice.invoiceNumber}
          quotationSerial={selectedQuotation.serialNumber}
          dateLabel={selectedDateLabel}
          customerName={selectedQuotation.customerName}
          companyName={selectedEnquiry?.companyName}
          email={selectedEnquiry?.email}
          mobileNumber={selectedEnquiry?.mobileNumber}
          address={selectedEnquiry?.address}
          gstNumber={selectedInvoice.gstNumber}
          serviceLabel={selectedQuotation.serviceType}
          totalBillAmount={selectedSummary.totalBillAmount}
          previousPaidAmount={selectedSummary.previousPaidAmount}
          currentPaymentAmount={selectedSummary.currentPaymentAmount}
          amountReceived={selectedSummary.amountReceived}
          remainingAmount={selectedSummary.remainingAmount}
          percentage={selectedInvoice.percentage}
        />
      )}
    </>
  );
}
