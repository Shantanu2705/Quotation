"use client";

import { useState, useEffect, useRef } from "react";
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
import { Loader2, CheckCircle2, Info } from "lucide-react";
import { toast } from "sonner";
import { BillingPdfTemplate } from "./BillingPdfTemplate";
import { formatINR, generateBillingPdf, getQuotationPaidAmount, roundCurrency } from "@/lib/billingPdf";

interface TotalBillPaidDialogProps {
  quotation: Quotation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TotalBillPaidDialog({ quotation, open, onOpenChange }: TotalBillPaidDialogProps) {
  const [totalPrice, setTotalPrice] = useState<string>("");
  const [amountPaidNow, setAmountPaidNow] = useState<string>("");
  const [invoiceNumber, setInvoiceNumber] = useState<string>("");
  const [gstNumber, setGstNumber] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lockedPreviousPaid, setLockedPreviousPaid] = useState<number | null>(null);

  const { addInvoice, invoices } = useInvoices();
  const { enquiries } = useEnquiries();
  const { updateQuotation } = useQuotations();
  const printRef = useRef<HTMLDivElement>(null);

  const livePreviousPaid = quotation ? getQuotationPaidAmount(quotation.id, invoices) : 0;
  const previousPaid = lockedPreviousPaid ?? livePreviousPaid;

  useEffect(() => {
    if (open && quotation) {
      setLockedPreviousPaid(null);
      const prior = getQuotationPaidAmount(quotation.id, invoices);
      const due = Math.max(0, roundCurrency(quotation.price - prior));
      setTotalPrice(quotation.price.toString());
      setAmountPaidNow(due.toString());
      setInvoiceNumber(`PAY-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
      setGstNumber("");
    } else if (!open) {
      setLockedPreviousPaid(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, quotation?.id]);

  if (!quotation) return null;

  const numTotalPrice = roundCurrency(Number(totalPrice) || 0);
  const numAmountPaidNow = Math.max(0, roundCurrency(Number(amountPaidNow) || 0));
  const totalReceived = roundCurrency(previousPaid + numAmountPaidNow);
  const remainingAmount = Math.max(0, roundCurrency(numTotalPrice - totalReceived));
  const percentage =
    numTotalPrice > 0 ? Number(((totalReceived / numTotalPrice) * 100).toFixed(2)) : 100;

  const enquiry = enquiries.find((e) => e.id === quotation.enquiryId);
  const dateLabel = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");

  const handleTotalPriceChange = (val: string) => {
    setTotalPrice(val);
    const nextTotal = roundCurrency(Number(val) || 0);
    const nextDue = Math.max(0, roundCurrency(nextTotal - previousPaid));
    setAmountPaidNow(nextDue.toString());
  };

  const handleGenerate = async () => {
    if (numTotalPrice <= 0) {
      toast.error("Please enter a valid total bill amount.");
      return;
    }

    if (totalReceived <= 0) {
      toast.error("Total amount received must be greater than ₹0.");
      return;
    }

    if (!invoiceNumber.trim()) {
      toast.error("Please enter an invoice/receipt number.");
      return;
    }

    if (!printRef.current) return;

    // Freeze previousPaid before addInvoice triggers live snapshot updates so PDF never double-counts
    setLockedPreviousPaid(previousPaid);
    setIsSubmitting(true);
    try {
      await addInvoice({
        quotationId: quotation.id,
        invoiceNumber: invoiceNumber.trim(),
        type: "Full Payment Receipt",
        amount: numAmountPaidNow,
        percentage,
        status: remainingAmount === 0 ? "Paid" : "Pending",
        customerName: quotation.customerName,
        totalBillAmount: numTotalPrice,
        previousPaidAmount: previousPaid,
        currentPaymentAmount: numAmountPaidNow,
        amountReceived: totalReceived,
        remainingAmount,
        ...(gstNumber.trim() ? { gstNumber: gstNumber.trim() } : {}),
      });

      await updateQuotation(quotation.id, {
        paymentStatus: remainingAmount === 0 ? "Payment Confirmed" : "Advance Payment Confirmed",
        price: numTotalPrice,
      });

      await generateBillingPdf(printRef.current, invoiceNumber.trim());

      toast.success(
        remainingAmount === 0
          ? "Total Bill Paid receipt downloaded"
          : "Payment receipt downloaded with remaining balance details"
      );
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      setLockedPreviousPaid(null);
      toast.error("Failed to generate Total Bill Paid receipt");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Total Bill Paid Receipt
            </DialogTitle>
            <DialogDescription>
              Record full or final settlement payment for {quotation.customerName} ({quotation.serialNumber}).
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-3">
            <div className="flex justify-between items-center bg-muted/50 p-3.5 rounded-lg border">
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap mr-4">
                Total Bill Amount (₹)
              </span>
              <Input
                type="number"
                value={totalPrice}
                onChange={(e) => handleTotalPriceChange(e.target.value)}
                className="font-bold text-lg text-right h-auto py-1 max-w-[160px]"
              />
            </div>

            {previousPaid > 0 && (
              <div className="flex justify-between items-center bg-blue-50/70 px-3.5 py-2.5 rounded-lg border border-blue-200 text-sm">
                <span className="font-medium text-blue-900">Previously Received (Advance / Earlier)</span>
                <span className="font-bold text-blue-900">₹{formatINR(previousPaid)}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Receipt Number</label>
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
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  {previousPaid > 0 ? "Final Payment Received Now (₹)" : "Amount Received (₹)"}
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setAmountPaidNow(Math.max(0, roundCurrency(numTotalPrice - previousPaid)).toString())
                  }
                  className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                >
                  Pay Full Remaining (₹{formatINR(Math.max(0, numTotalPrice - previousPaid))})
                </button>
              </div>
              <Input
                type="number"
                value={amountPaidNow}
                onChange={(e) => setAmountPaidNow(e.target.value)}
                className="font-semibold text-base"
              />
            </div>

            {/* Summary */}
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
            <Button
              onClick={handleGenerate}
              disabled={isSubmitting}
              className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Download Paid Bill PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BillingPdfTemplate
        ref={printRef}
        documentType="Full Payment Receipt"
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
        totalBillAmount={numTotalPrice}
        previousPaidAmount={previousPaid}
        currentPaymentAmount={numAmountPaidNow}
        amountReceived={totalReceived}
        remainingAmount={remainingAmount}
        percentage={percentage}
      />
    </>
  );
}
