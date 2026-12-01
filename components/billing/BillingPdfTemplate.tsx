"use client";

import React, { forwardRef } from "react";
import { UserCircle } from "lucide-react";
import { formatINR, roundCurrency } from "@/lib/billingPdf";

export type BillingDocumentType =
  | "Advance Receipt"
  | "Full Payment Receipt"
  | "GST Invoice"
  | "Blank Invoice";

export interface BillingPdfTemplateProps {
  documentType: BillingDocumentType;
  invoiceNumber: string;
  quotationSerial?: string | null;
  dateLabel: string;
  customerName: string;
  companyName?: string;
  email?: string;
  mobileNumber?: string;
  address?: string;
  gstNumber?: string;
  serviceLabel: string;
  totalBillAmount: number;
  previousPaidAmount?: number;
  currentPaymentAmount?: number;
  amountReceived: number;
  remainingAmount: number;
  percentage?: number;
}

const DOCUMENT_TITLES: Record<BillingDocumentType, string> = {
  "Advance Receipt": "ADVANCE RECEIPT",
  "Full Payment Receipt": "TOTAL BILL PAID RECEIPT",
  "GST Invoice": "GST INVOICE",
  "Blank Invoice": "INVOICE",
};

export const BillingPdfTemplate = forwardRef<HTMLDivElement, BillingPdfTemplateProps>(
  (
    {
      documentType,
      invoiceNumber,
      quotationSerial,
      dateLabel,
      customerName,
      companyName,
      email,
      mobileNumber,
      address,
      gstNumber,
      serviceLabel,
      totalBillAmount,
      previousPaidAmount = 0,
      currentPaymentAmount = 0,
      amountReceived,
      remainingAmount,
      percentage,
    },
    ref
  ) => {
    const safeTotalBill = Math.max(0, roundCurrency(totalBillAmount));
    const safePreviousPaid = Math.max(0, roundCurrency(previousPaidAmount));
    const safeCurrentPayment = Math.max(0, roundCurrency(currentPaymentAmount));
    const safeReceived = Math.max(0, roundCurrency(amountReceived));
    const safeRemaining = Math.max(0, roundCurrency(remainingAmount));
    const hasRemainingBalance = safeRemaining > 0;

    const customerHeading =
      documentType === "GST Invoice" || documentType === "Blank Invoice"
        ? "BILLED TO"
        : "RECEIVED FROM";

    const currentPaymentLabel = (() => {
      if (documentType === "Advance Receipt") {
        const pctLabel = percentage && percentage > 0 ? ` (${percentage}%)` : "";
        return `Advance Payment Received${pctLabel}`;
      }
      if (documentType === "Full Payment Receipt") {
        return safePreviousPaid > 0
          ? "Final Payment Received (Settlement)"
          : "Full Bill Payment Received";
      }
      return "Payment Received";
    })();

    return (
      <div ref={ref} style={{ display: "none" }}>
        <div
          style={{
            position: "relative",
            width: "794px",
            minHeight: "1123px",
            padding: "36px",
            backgroundColor: "#ffffff",
            color: "#1e3a8a",
            fontFamily: "sans-serif",
            border: "15px solid #DAA520",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Watermark */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 0,
              opacity: 0.1,
              pointerEvents: "none",
            }}
          >
            <img
              src="/watermark.png"
              crossOrigin="anonymous"
              alt="watermark"
              style={{ width: "80%", height: "auto", filter: "grayscale(100%)" }}
            />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "24px",
                paddingBottom: "18px",
                borderBottom: "2px solid #DAA520",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <img
                  src="/logo.png?v=3"
                  crossOrigin="anonymous"
                  alt="Digital Dictionary Logo"
                  style={{ maxHeight: "105px", objectFit: "contain" }}
                />
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: "13px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  color: "#1e3a8a",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginBottom: "6px" }}>
                  <p
                    style={{
                      fontWeight: 900,
                      margin: 0,
                      lineHeight: 1.15,
                      fontSize: "22px",
                      color: "#1e3a8a",
                      letterSpacing: "1px",
                    }}
                  >
                    📱 +91 6291111428
                  </p>
                  <p
                    style={{
                      fontWeight: 700,
                      margin: "4px 0 0 0",
                      fontSize: "14px",
                      color: "#1e3a8a",
                      letterSpacing: "0.5px",
                    }}
                  >
                    ☎️ +91 6297868104 (Office)
                  </p>
                </div>
                <p style={{ margin: "0 0 3px 0", fontWeight: 500 }}>
                  📧 admin07digitaldictionary@gmail.com
                </p>
                <p style={{ margin: "0 0 3px 0", fontWeight: 500 }}>🌐 www.digitaldictionary.in</p>
                <p style={{ margin: 0, fontWeight: 500, color: "#1e3a8a" }}>
                  📍 Neelkamal Shopping Plaza, D.L.Roy Sarani, Ward 6, Siliguri, WB 734001
                </p>
              </div>
            </div>

            {/* Document Badge & Meta */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "24px",
                fontWeight: 700,
                fontSize: "13px",
                color: "#C5A059",
              }}
            >
              <div>
                <p style={{ margin: "0 0 4px 0" }}>INVOICE NO : {invoiceNumber}</p>
                {quotationSerial && (
                  <p style={{ margin: 0 }}>QUOTATION ID : {quotationSerial}</p>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px", marginBottom: "6px" }}>
                  <span
                    style={{
                      backgroundColor: "#fef3c7",
                      color: "#92400e",
                      border: "1px solid #f59e0b",
                      padding: "3px 10px",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.8px",
                    }}
                  >
                    {DOCUMENT_TITLES[documentType]}
                  </span>
                  <span
                    style={{
                      backgroundColor: hasRemainingBalance ? "#fef2f2" : "#ecfdf5",
                      color: hasRemainingBalance ? "#991b1b" : "#065f46",
                      border: hasRemainingBalance ? "1px solid #fca5a5" : "1px solid #6ee7b7",
                      padding: "3px 10px",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.6px",
                    }}
                  >
                    {hasRemainingBalance ? "BALANCE DUE" : "PAID IN FULL"}
                  </span>
                </div>
                <span>Date : {dateLabel}</span>
              </div>
            </div>

            {/* Customer */}
            <div style={{ marginBottom: "28px" }}>
              <h3
                style={{
                  color: "#C5A059",
                  fontWeight: 900,
                  letterSpacing: "1.5px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  margin: "0 0 10px 0",
                  textTransform: "uppercase",
                }}
              >
                <UserCircle size={18} /> {customerHeading}
              </h3>
              {companyName && (
                <p
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    margin: 0,
                    color: "#d97706",
                  }}
                >
                  {companyName}
                </p>
              )}
              <p
                style={{
                  margin: 0,
                  textTransform: "uppercase",
                  fontWeight: companyName ? 600 : 700,
                  fontSize: companyName ? "15px" : "18px",
                  color: companyName ? "#1e3a8a" : "#d97706",
                }}
              >
                {customerName || "Customer Name"}
              </p>
              {email && (
                <p style={{ margin: "2px 0 0 0", textTransform: "uppercase", fontSize: "13px", color: "#1e3a8a" }}>
                  {email}
                </p>
              )}
              {mobileNumber && (
                <p style={{ margin: "2px 0 0 0", fontSize: "13px", color: "#1e3a8a" }}>{mobileNumber}</p>
              )}
              {address && (
                <p
                  style={{
                    margin: "4px 0 0 0",
                    textTransform: "uppercase",
                    whiteSpace: "pre-wrap",
                    color: "#1e3a8a",
                    fontSize: "11px",
                  }}
                >
                  {address}
                </p>
              )}
              {gstNumber && (
                <p
                  style={{
                    margin: "6px 0 0 0",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: "13px",
                    color: "#1e3a8a",
                  }}
                >
                  GSTIN: {gstNumber}
                </p>
              )}
            </div>

            {/* Line Items Table */}
            <table
              style={{
                width: "100%",
                textAlign: "left",
                borderCollapse: "collapse",
                marginBottom: "28px",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      padding: "10px 14px",
                      fontWeight: 700,
                      width: "72%",
                      color: "#1e3a8a",
                      borderBottom: "2px solid #b8860b",
                    }}
                  >
                    Description
                  </th>
                  <th
                    style={{
                      padding: "10px 14px",
                      fontWeight: 700,
                      textAlign: "right",
                      color: "#1e3a8a",
                      borderBottom: "2px solid #b8860b",
                    }}
                  >
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "12px 14px",
                      color: "#1e3a8a",
                      borderBottom: "1px solid #b8860b",
                    }}
                  >
                    {documentType === "Blank Invoice"
                      ? serviceLabel || "Service"
                      : `Total Quoted Price for ${serviceLabel}`}
                  </td>
                  <td
                    style={{
                      padding: "12px 14px",
                      textAlign: "right",
                      fontWeight: 600,
                      color: "#1e3a8a",
                      borderBottom: "1px solid #b8860b",
                    }}
                  >
                    ₹{formatINR(safeTotalBill)}
                  </td>
                </tr>

                {safePreviousPaid > 0 && (
                  <tr>
                    <td
                      style={{
                        padding: "12px 14px",
                        color: "#1e3a8a",
                        borderBottom: "1px solid #b8860b",
                      }}
                    >
                      Previous Payment(s) Received
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        textAlign: "right",
                        fontWeight: 600,
                        color: "#065f46",
                        borderBottom: "1px solid #b8860b",
                      }}
                    >
                      - ₹{formatINR(safePreviousPaid)}
                    </td>
                  </tr>
                )}

                {safeCurrentPayment > 0 && (
                  <tr>
                    <td
                      style={{
                        padding: "12px 14px",
                        color: "#1e3a8a",
                        borderBottom: "1px solid #b8860b",
                      }}
                    >
                      {currentPaymentLabel}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        textAlign: "right",
                        fontWeight: 600,
                        color: "#065f46",
                        borderBottom: "1px solid #b8860b",
                      }}
                    >
                      - ₹{formatINR(safeCurrentPayment)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Payment Summary Cards */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "18px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "50%",
                  padding: "18px 20px",
                  borderRadius: "8px",
                  backgroundColor: "#ecfdf5",
                  border: "1px solid #a7f3d0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#065f46" }}>
                    Total Amount Received
                  </span>
                  <span style={{ fontSize: "20px", fontWeight: 900, color: "#064e3b" }}>
                    ₹{formatINR(safeReceived)}
                  </span>
                </div>
              </div>

              <div
                style={{
                  width: "50%",
                  padding: "18px 20px",
                  borderRadius: "8px",
                  backgroundColor: hasRemainingBalance ? "#fef2f2" : "#f0fdf4",
                  border: hasRemainingBalance ? "1px solid #fecaca" : "1px solid #bbf7d0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: hasRemainingBalance ? "#991b1b" : "#166534",
                    }}
                  >
                    Remaining Amount
                  </span>
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: 900,
                      color: hasRemainingBalance ? "#7f1d1d" : "#14532d",
                    }}
                  >
                    {hasRemainingBalance ? `₹${formatINR(safeRemaining)}` : "₹0.00 (Paid)"}
                  </span>
                </div>
              </div>
            </div>

            {/* Spacer */}
            <div style={{ flexGrow: 1 }} />

            {/* Footer - Totals, Conditional Bank Details + QR, and Stamp */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginTop: "24px",
                marginBottom: "8px",
                paddingTop: "20px",
                borderTop: "1px solid #b8860b",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#1e3a8a" }}>
                    Total Bill Amount:
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: 900, color: "#1e3a8a" }}>
                    ₹ {formatINR(safeTotalBill)}/-
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: "#065f46" }}>
                    Total Amount Received:
                  </span>
                  <span style={{ fontSize: "17px", fontWeight: 900, color: "#064e3b" }}>
                    ₹ {formatINR(safeReceived)}/-
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: hasRemainingBalance ? "#991b1b" : "#166534",
                    }}
                  >
                    Remaining Amount:
                  </span>
                  <span
                    style={{
                      fontSize: "17px",
                      fontWeight: 900,
                      color: hasRemainingBalance ? "#7f1d1d" : "#14532d",
                    }}
                  >
                    ₹ {formatINR(safeRemaining)}/-
                  </span>
                </div>

                {/* Only render Bank Details & QR if there is a remaining amount > 0 */}
                {hasRemainingBalance && (
                  <div
                    style={{
                      display: "flex",
                      gap: "14px",
                      alignItems: "center",
                      marginTop: "10px",
                    }}
                  >
                    <div
                      style={{
                        color: "#1e3a8a",
                        backgroundColor: "#f8fafc",
                        border: "1px solid #cbd5e1",
                        width: "270px",
                        padding: "10px 12px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        lineHeight: 1.45,
                      }}
                    >
                      <p style={{ fontWeight: 700, margin: "0 0 4px 0", color: "#d97706" }}>
                        Bank Details:
                      </p>
                      <p style={{ margin: 0, fontWeight: 700 }}>Digital Dictionary</p>
                      <p style={{ margin: 0 }}>Axis Bank Bagdogra Branch</p>
                      <p style={{ margin: 0 }}>
                        Account No: <span style={{ fontWeight: 700 }}>926020029844176</span>
                      </p>
                      <p style={{ margin: 0 }}>
                        IFSC Code: <span style={{ fontWeight: 700 }}>UTIB0005857</span>
                      </p>
                    </div>
                    <div
                      style={{
                        padding: "6px",
                        border: "1px solid #cbd5e1",
                        backgroundColor: "#ffffff",
                        borderRadius: "6px",
                      }}
                    >
                      <img
                        src="/QR.jpeg"
                        crossOrigin="anonymous"
                        alt="QR Code"
                        style={{
                          width: "86px",
                          height: "86px",
                          display: "block",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div
                style={{
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <img
                  src="/stamp.png"
                  crossOrigin="anonymous"
                  alt="Digital Dictionary Stamp"
                  style={{
                    width: "155px",
                    height: "auto",
                    transform: "rotate(2deg)",
                    marginBottom: "8px",
                  }}
                />
                <p
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    margin: "4px 0 0 0",
                    color: "#1e3a8a",
                    borderTop: "1px solid #1e3a8a",
                    paddingTop: "4px",
                  }}
                >
                  Authorized Stamp and Signature
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

BillingPdfTemplate.displayName = "BillingPdfTemplate";
