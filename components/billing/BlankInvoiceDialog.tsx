"use client";

import { useState, useRef } from "react";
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
import { Label } from "@/components/ui/label";
import { Loader2, Download, Info } from "lucide-react";
import { toast } from "sonner";
import { BillingPdfTemplate } from "./BillingPdfTemplate";
import { formatINR, generateBillingPdf, roundCurrency } from "@/lib/billingPdf";

interface BlankInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BlankInvoiceDialog({ open, onOpenChange }: BlankInvoiceDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    address: "",
    gstNumber: "",
    serviceDescription: "",
    amount: "",
    amountReceived: "0",
    invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
  });

  const printRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const numAmount = Math.max(0, roundCurrency(Number(formData.amount) || 0));
  const numReceived = Math.max(0, roundCurrency(Number(formData.amountReceived) || 0));
  const remainingAmount = Math.max(0, roundCurrency(numAmount - numReceived));
  const dateLabel = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");

  const handleDownload = async () => {
    if (!printRef.current) return;

    setIsGenerating(true);
    try {
      await generateBillingPdf(printRef.current, formData.invoiceNumber || "Blank-Invoice");
      toast.success("Blank invoice PDF downloaded");
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      toast.error("Failed to generate PDF");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle>Generate Blank Invoice</DialogTitle>
            <DialogDescription>
              Fill out the details below to generate a standalone PDF invoice. This will not be saved to the database.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3.5 py-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="customerName">Customer Name</Label>
                <Input
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="gstNumber">GSTIN (Optional)</Label>
                <Input
                  id="gstNumber"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  placeholder="Optional GSTIN"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="address">Address (Optional)</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St, City"
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="serviceDescription">Service Description</Label>
              <Input
                id="serviceDescription"
                name="serviceDescription"
                value={formData.serviceDescription}
                onChange={handleChange}
                placeholder="Consulting Services"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="amount">Total Amount (₹)</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="5000"
                />
              </div>

              <div className="grid gap-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="amountReceived">Amount Received (₹)</Label>
                  {numAmount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, amountReceived: numAmount.toString() }))
                      }
                      className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                    >
                      Mark Paid
                    </button>
                  )}
                </div>
                <Input
                  id="amountReceived"
                  name="amountReceived"
                  type="number"
                  value={formData.amountReceived}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
            </div>

            {numAmount > 0 && (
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
                    ? `Remaining balance ₹${formatINR(remainingAmount)}: Bank Details & QR Code will be included in the PDF.`
                    : "Paid in full (₹0 remaining): Bank Details & QR Code will NOT be added to the PDF."}
                </span>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isGenerating}>
              Cancel
            </Button>
            <Button
              onClick={handleDownload}
              disabled={isGenerating || !formData.customerName || !formData.amount}
              className="gap-2"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BillingPdfTemplate
        ref={printRef}
        documentType="Blank Invoice"
        invoiceNumber={formData.invoiceNumber}
        dateLabel={dateLabel}
        customerName={formData.customerName || "Customer Name"}
        address={formData.address || undefined}
        gstNumber={formData.gstNumber.trim() || undefined}
        serviceLabel={formData.serviceDescription || "Service"}
        totalBillAmount={numAmount}
        previousPaidAmount={0}
        currentPaymentAmount={numReceived}
        amountReceived={numReceived}
        remainingAmount={remainingAmount}
      />
    </>
  );
}
