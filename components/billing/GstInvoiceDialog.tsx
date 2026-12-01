"use client";

import { useState, useRef, useEffect } from "react";
import { Quotation, useQuotations } from "@/hooks/useQuotations";
import { useInvoices } from "@/hooks/useInvoices";
import { useEnquiries } from "@/hooks/useEnquiries";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Info } from "lucide-react";
import { toast } from "sonner";
import { BillingPdfTemplate } from "./BillingPdfTemplate";
import { formatINR, generateBillingPdf, getQuotationPaidAmount, roundCurrency } from "@/lib/billingPdf";

interface GstInvoiceDialogProps {
  quotation: Quotation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GstInvoiceDialog({ quotation, open, onOpenChange }: GstInvoiceDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [amountPaidNow, setAmountPaidNow] = useState<string>("0");
  const [gstNumber, setGstNumber] = useState<string>("");
  const [lockedPreviousPaid, setLockedPreviousPaid] = useState<number | null>(null);
  const { addInvoice, invoices } = useInvoices();
  const { enquiries } = useEnquiries();
  const { updateQuotation } = useQuotations();
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && quotation) {
      setLockedPreviousPaid(null);
      const prior = getQuotationPaidAmount(quotation.id, invoices);
      const due = Math.max(0, roundCurrency(quotation.price - prior));
      setInvoiceNumber(`GST-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
      setAmount(quotation.price.toString());
      setAmountPaidNow(quotation.paymentStatus === "Payment Confirmed" ? due.toString() : "0");
      setGstNumber("");
    } else if (!open) {
      setLockedPreviousPaid(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, quotation?.id]);

  if (!quotation) return null;

  const previousPaid = lockedPreviousPaid ?? getQuotationPaidAmount(quotation.id, invoices);
  const numAmount = roundCurrency(Number(amount) || 0);
  const numPaidNow = Math.max(0, roundCurrency(Number(amountPaidNow) || 0));
  const totalReceived = roundCurrency(previousPaid + numPaidNow);
  const remainingAmount = Math.max(0, roundCurrency(numAmount - totalReceived));
  const percentage =
    numAmount > 0 ? Number(((totalReceived / numAmount) * 100).toFixed(2)) : 0;

  const enquiry = enquiries.find((e) => e.id === quotation.enquiryId);
  const dateLabel = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");

  const handleGenerate = async () => {
    if (!printRef.current) return;

    if (numAmount <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    if (!invoiceNumber.trim()) {
      toast.error("Please enter an invoice number.");
      return;
    }

    // Freeze previousPaid before addInvoice triggers live snapshot updates so PDF never double-counts
    setLockedPreviousPaid(previousPaid);
    setIsSubmitting(true);
    try {
      await addInvoice({
        quotationId: quotation.id,
        invoiceNumber: invoiceNumber.trim(),
        type: "GST Invoice",
        amount: numAmount,
        percentage,
        status: remainingAmount === 0 ? "Paid" : "Pending",
        customerName: quotation.customerName,
        totalBillAmount: numAmount,
        previousPaidAmount: previousPaid,
        currentPaymentAmount: numPaidNow,
        amountReceived: totalReceived,
        remainingAmount,
        ...(gstNumber.trim() ? { gstNumber: gstNumber.trim() } : {}),
      });

      const nextPaymentStatus =
        remainingAmount === 0
          ? "Payment Confirmed"
          : totalReceived > 0
          ? "Advance Payment Confirmed"
          : "Payment Pending";

      await updateQuotation(quotation.id, {
        paymentStatus: nextPaymentStatus,
        price: numAmount,
      });

      await generateBillingPdf(printRef.current, invoiceNumber.trim());

      toast.success("GST Invoice generated successfully");
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      setLockedPreviousPaid(null);
      toast.error("Failed to generate GST Invoice");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle>Generate GST Invoice</DialogTitle>
            <DialogDescription>
              Create a GST Invoice for {quotation.customerName}&apos;s confirmed quotation ({quotation.serialNumber}).
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 flex flex-col space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Invoice Number</label>
                <Input value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">GST Number (Optional)</label>
                <Input
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="Enter GSTIN if any"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Total Invoice Amount (₹)</label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="font-bold text-lg"
              />
            </div>

            {previousPaid > 0 && (
              <div className="flex justify-between items-center bg-blue-50/70 px-3.5 py-2.5 rounded-lg border border-blue-200 text-sm">
                <span className="font-medium text-blue-900">Prior Payments Received</span>
                <span className="font-bold text-blue-900">₹{formatINR(previousPaid)}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-medium">Additional Payment Received Now (₹)</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setAmountPaidNow(Math.max(0, roundCurrency(numAmount - previousPaid)).toString())
                    }
                    className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                  >
                    Mark Full Paid
                  </button>
                  <button
                    type="button"
                    onClick={() => setAmountPaidNow("0")}
                    className="text-xs font-medium text-muted-foreground hover:underline cursor-pointer"
                  >
                    ₹0
                  </button>
                </div>
              </div>
              <Input
                type="number"
                value={amountPaidNow}
                onChange={(e) => setAmountPaidNow(e.target.value)}
                className="font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                <p className="text-xs font-semibold text-emerald-800">Total Amount Received</p>
                <p className="text-lg font-black text-emerald-950">₹{formatINR(totalReceived)}</p>
              </div>
              <div
                className={`p-3 rounded-lg border ${
                  remainingAmount > 0
                    ? "bg-red-50 border-red-200"
                    : "bg-emerald-50/70 border-emerald-200"
                }`}
              >
                <p
                  className={`text-xs font-semibold ${
                    remainingAmount > 0 ? "text-red-800" : "text-emerald-800"
                  }`}
                >
                  Remaining Amount
                </p>
                <p
                  className={`text-lg font-black ${
                    remainingAmount > 0 ? "text-red-900" : "text-emerald-900"
                  }`}
                >
                  ₹{formatINR(remainingAmount)}
                </p>
              </div>
            </div>

            <div
              className={`flex items-start gap-2 rounded-lg p-3 text-xs border ${
                remainingAmount > 0
                  ? "bg-amber-50 text-amber-900 border-amber-200"
                  : "bg-emerald-50 text-emerald-900 border-emerald-200"
              }`}
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {remainingAmount > 0
                  ? "Remaining balance detected: Bank Details & QR Code will be added to the PDF automatically."
                  : "Zero remaining balance: Bank Details & QR Code will NOT be added to the PDF."}
              </span>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleGenerate} disabled={isSubmitting} className="gap-2">
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Generate Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BillingPdfTemplate
        ref={printRef}
        documentType="GST Invoice"
        invoiceNumber={invoiceNumber}
        quotationSerial={quotation.serialNumber}
        dateLabel={dateLabel}
        customerName={quotation.customerName}
        companyName={enquiry?.companyName}
        email={enquiry?.email}
        mobileNumber={enquiry?.mobileNumber}
        address={enquiry?.address}
        gstNumber={gstNumber.trim() || undefined}
        serviceLabel={quotation.serviceType}
        totalBillAmount={numAmount}
        previousPaidAmount={previousPaid}
        currentPaymentAmount={numPaidNow}
        amountReceived={totalReceived}
        remainingAmount={remainingAmount}
        percentage={percentage}
      />
    </>
  );
}
