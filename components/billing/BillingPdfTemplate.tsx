"use client";

import React, { forwardRef, useEffect, useState } from "react";
import { formatINR, roundCurrency } from "@/lib/billingPdf";
import {
  getCachedLuxuryFramePng,
  getCachedLuxuryFramePngSync,
  LUXURY_PALETTE,
} from "@/lib/luxuryPdfArtwork";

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
  "Full Payment Receipt": "TOTAL BILL PAID",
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
    const [framePng, setFramePng] = useState<string>(() => getCachedLuxuryFramePngSync());

    useEffect(() => {
      if (framePng) return;
      let active = true;
      getCachedLuxuryFramePng().then((url) => {
        if (active && url) setFramePng(url);
      });
      return () => {
        active = false;
      };
    }, [framePng]);

    const safeTotalBill = Math.max(0, roundCurrency(totalBillAmount));
    const safePreviousPaid = Math.max(0, roundCurrency(previousPaidAmount));
    const safeCurrentPayment = Math.max(0, roundCurrency(currentPaymentAmount));
    const safeReceived = Math.max(0, roundCurrency(amountReceived));
    const safeRemaining = Math.max(0, roundCurrency(remainingAmount));
    const hasRemainingBalance = safeRemaining > 0;

    const customerHeading =
      documentType === "GST Invoice" || documentType === "Blank Invoice"
        ? "Billed To:"
        : "Received From:";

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

    const serifFont = 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif';
    const sansFont = 'Arial, Helvetica, sans-serif';

    return (
      <div ref={ref} style={{ display: "none" }}>
        <div
          style={{
            position: "relative",
            width: "794px",
            minHeight: "1123px",
            padding: "46px 56px 40px 56px",
            backgroundColor: LUXURY_PALETTE.paperBg,
            color: LUXURY_PALETTE.navy,
            fontFamily: sansFont,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Luxury Peacock-Feather & Filigree Frame */}
          {framePng && (
            <img
              src={framePng}
              alt=""
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "794px",
                height: "1123px",
                zIndex: 0,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Centered Subtle Brand Watermark */}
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
              opacity: 0.075,
              pointerEvents: "none",
            }}
          >
            <img
              src="/watermark.png"
              crossOrigin="anonymous"
              alt="watermark"
              style={{ width: "360px", height: "auto", filter: "grayscale(100%)" }}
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
            {/* Centered Prestigious Header */}
            <div style={{ textAlign: "center", marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "center", marginTop: "-14px", marginBottom: "-10px" }}>
                <img
                  src="/logo.png?v=4"
                  crossOrigin="anonymous"
                  alt="Digital Dictionary Logo"
                  style={{ height: "165px", width: "auto", objectFit: "contain" }}
                />
              </div>
              <h1
                style={{
                  fontFamily: serifFont,
                  fontSize: "27px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  color: LUXURY_PALETTE.navy,
                  margin: 0,
                  lineHeight: 1.15,
                  textTransform: "uppercase",
                }}
              >
                DIGITAL DICTIONARY
              </h1>
              <p
                style={{
                  fontFamily: serifFont,
                  fontSize: "13px",
                  color: LUXURY_PALETTE.gold,
                  margin: "4px 0 0 0",
                  letterSpacing: "0.4px",
                }}
              >
                Crafting Digital Growth, Inspiring Brands
              </p>
            </div>

            {/* 2-Column Contact Strip */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                fontSize: "11px",
                color: LUXURY_PALETTE.navy,
                paddingBottom: "14px",
                marginBottom: "18px",
                borderBottom: `1px solid ${LUXURY_PALETTE.goldLight}`,
                lineHeight: 1.5,
              }}
            >
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontWeight: 600 }}>+91 6291111428 • +91 6297868104 (Office)</p>
                <p style={{ margin: 0 }}>www.digitaldictionary.in</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: 0, fontWeight: 600 }}>admin07digitaldictionary@gmail.com</p>
                <p style={{ margin: 0 }}>
                  Neelkamal Shopping Plaza, D.L.Roy Sarani, Siliguri, WB 734001
                </p>
              </div>
            </div>

            {/* Centered Document Title */}
            <div style={{ textAlign: "center", marginBottom: "22px" }}>
              <h2
                style={{
                  fontFamily: serifFont,
                  fontSize: "30px",
                  fontWeight: 700,
                  letterSpacing: "2.2px",
                  color: LUXURY_PALETTE.navy,
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                {DOCUMENT_TITLES[documentType]}
              </h2>
              <div style={{ marginTop: "8px", display: "flex", justifyContent: "center" }}>
                <span
                  style={{
                    backgroundColor: hasRemainingBalance
                      ? LUXURY_PALETTE.redBg
                      : LUXURY_PALETTE.emeraldBg,
                    color: hasRemainingBalance
                      ? LUXURY_PALETTE.redDark
                      : LUXURY_PALETTE.emeraldDark,
                    border: `1px solid ${
                      hasRemainingBalance
                        ? LUXURY_PALETTE.redBorder
                        : LUXURY_PALETTE.emeraldBorder
                    }`,
                    padding: "2px 12px",
                    borderRadius: "9999px",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    letterSpacing: "0.9px",
                  }}
                >
                  {hasRemainingBalance ? "BALANCE DUE" : "PAID IN FULL"}
                </span>
              </div>
            </div>

            {/* Client & Meta Two-Column Info */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "24px",
                gap: "24px",
              }}
            >
              <div style={{ flex: 1, fontSize: "13px", lineHeight: 1.5 }}>
                <p
                  style={{
                    fontFamily: serifFont,
                    fontWeight: 700,
                    fontSize: "14px",
                    color: LUXURY_PALETTE.navy,
                    margin: "0 0 4px 0",
                  }}
                >
                  {customerHeading}
                </p>
                {companyName && (
                  <p
                    style={{
                      margin: 0,
                      fontWeight: 700,
                      fontSize: "14px",
                      textTransform: "uppercase",
                      color: LUXURY_PALETTE.goldText,
                    }}
                  >
                    {companyName}
                  </p>
                )}
                <p
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "14px",
                    textTransform: "uppercase",
                    color: LUXURY_PALETTE.navy,
                  }}
                >
                  {customerName || "Customer Name"}
                </p>
                {email && (
                  <p style={{ margin: "2px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>
                    {email}
                  </p>
                )}
                {mobileNumber && (
                  <p style={{ margin: "1px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>
                    {mobileNumber}
                  </p>
                )}
                {address && (
                  <p
                    style={{
                      margin: "3px 0 0 0",
                      fontSize: "10.5px",
                      textTransform: "uppercase",
                      whiteSpace: "pre-wrap",
                      color: LUXURY_PALETTE.navyLight,
                    }}
                  >
                    {address}
                  </p>
                )}
                {gstNumber && (
                  <p
                    style={{
                      margin: "4px 0 0 0",
                      fontSize: "11.5px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      color: LUXURY_PALETTE.navy,
                    }}
                  >
                    GSTIN: {gstNumber}
                  </p>
                )}
              </div>

              <div
                style={{
                  textAlign: "right",
                  fontSize: "13px",
                  lineHeight: 1.7,
                  color: LUXURY_PALETTE.navy,
                  minWidth: "215px",
                }}
              >
                <p style={{ margin: 0 }}>
                  <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Date: </span>
                  <span>{dateLabel}</span>
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Invoice #: </span>
                  <span style={{ fontWeight: 600 }}>{invoiceNumber}</span>
                </p>
                {quotationSerial && (
                  <p style={{ margin: 0 }}>
                    <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Quotation #: </span>
                    <span style={{ fontWeight: 600 }}>{quotationSerial}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Luxury Royal-Navy & Gold Grid Table */}
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                backgroundColor: "rgba(255, 255, 255, 0.62)",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: LUXURY_PALETTE.navy }}>
                  <th
                    style={{
                      padding: "11px 16px",
                      textAlign: "left",
                      fontFamily: serifFont,
                      fontSize: "12.5px",
                      fontWeight: 700,
                      letterSpacing: "0.8px",
                      color: LUXURY_PALETTE.headerGoldText,
                      border: `1px solid ${LUXURY_PALETTE.navy}`,
                      width: "70%",
                    }}
                  >
                    ITEMIZED DESCRIPTION
                  </th>
                  <th
                    style={{
                      padding: "11px 16px",
                      textAlign: "right",
                      fontFamily: serifFont,
                      fontSize: "12.5px",
                      fontWeight: 700,
                      letterSpacing: "0.8px",
                      color: LUXURY_PALETTE.headerGoldText,
                      border: `1px solid ${LUXURY_PALETTE.navy}`,
                    }}
                  >
                    AMOUNT
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "13px 16px",
                      fontSize: "13.5px",
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    {documentType === "Blank Invoice"
                      ? serviceLabel || "Service"
                      : `Total Quoted Price for ${serviceLabel}`}
                  </td>
                  <td
                    style={{
                      padding: "13px 16px",
                      textAlign: "right",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    ₹{formatINR(safeTotalBill)}
                  </td>
                </tr>

                {safePreviousPaid > 0 && (
                  <tr>
                    <td
                      style={{
                        padding: "13px 16px",
                        fontSize: "13.5px",
                        color: LUXURY_PALETTE.navy,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      Previous Payment(s) Received
                    </td>
                    <td
                      style={{
                        padding: "13px 16px",
                        textAlign: "right",
                        fontSize: "13.5px",
                        fontWeight: 700,
                        color: LUXURY_PALETTE.emeraldDark,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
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
                        padding: "13px 16px",
                        fontSize: "13.5px",
                        color: LUXURY_PALETTE.navy,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      {currentPaymentLabel}
                    </td>
                    <td
                      style={{
                        padding: "13px 16px",
                        textAlign: "right",
                        fontSize: "13.5px",
                        fontWeight: 700,
                        color: LUXURY_PALETTE.emeraldDark,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      - ₹{formatINR(safeCurrentPayment)}
                    </td>
                  </tr>
                )}

                {/* Subtle empty ruled row matching stationery aesthetic */}
                <tr>
                  <td
                    style={{
                      height: "26px",
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  />
                  <td
                    style={{
                      height: "26px",
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  />
                </tr>
              </tbody>
            </table>

            {/* Right-Aligned Summary Grid + Conditional Bank Details */}
            <div
              style={{
                display: "flex",
                justifyContent: hasRemainingBalance ? "space-between" : "flex-end",
                alignItems: "flex-start",
                marginTop: "0px",
                gap: "20px",
              }}
            >
              {/* Bank Details & QR ONLY when remainingAmount > 0 */}
              {hasRemainingBalance && (
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    marginTop: "18px",
                    padding: "10px 12px",
                    backgroundColor: "rgba(255, 255, 255, 0.78)",
                    border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    borderRadius: "4px",
                  }}
                >
                  <div
                    style={{
                      color: LUXURY_PALETTE.navy,
                      fontSize: "11.5px",
                      lineHeight: 1.45,
                    }}
                  >
                    <p
                      style={{
                        fontFamily: serifFont,
                        fontWeight: 700,
                        margin: "0 0 3px 0",
                        color: LUXURY_PALETTE.goldText,
                        fontSize: "12px",
                      }}
                    >
                      Bank Details (For Remaining Balance):
                    </p>
                    <p style={{ margin: 0, fontWeight: 700 }}>Digital Dictionary</p>
                    <p style={{ margin: 0 }}>Axis Bank Bagdogra Branch</p>
                    <p style={{ margin: 0 }}>
                      A/C No: <span style={{ fontWeight: 700 }}>926020029844176</span>
                    </p>
                    <p style={{ margin: 0 }}>
                      IFSC: <span style={{ fontWeight: 700 }}>UTIB0005857</span>
                    </p>
                  </div>
                  <div
                    style={{
                      padding: "4px",
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      backgroundColor: "#ffffff",
                      borderRadius: "4px",
                    }}
                  >
                    <img
                      src="/QR.jpeg"
                      crossOrigin="anonymous"
                      alt="QR Code"
                      style={{
                        width: "80px",
                        height: "80px",
                        display: "block",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Totals Grid attached cleanly to the right of the table */}
              <table
                style={{
                  borderCollapse: "collapse",
                  minWidth: "300px",
                  backgroundColor: "rgba(255, 255, 255, 0.72)",
                }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        padding: "9px 14px",
                        fontFamily: serifFont,
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: LUXURY_PALETTE.navy,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                        borderTop: "none",
                      }}
                    >
                      Total Bill Amount
                    </td>
                    <td
                      style={{
                        padding: "9px 14px",
                        textAlign: "right",
                        fontSize: "13.5px",
                        fontWeight: 700,
                        color: LUXURY_PALETTE.navy,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                        borderTop: "none",
                      }}
                    >
                      ₹{formatINR(safeTotalBill)}
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "9px 14px",
                        fontFamily: serifFont,
                        fontSize: "13.5px",
                        fontWeight: 700,
                        color: LUXURY_PALETTE.emeraldDark,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      Total Amount Received
                    </td>
                    <td
                      style={{
                        padding: "9px 14px",
                        textAlign: "right",
                        fontSize: "14px",
                        fontWeight: 800,
                        color: LUXURY_PALETTE.emeraldText,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      ₹{formatINR(safeReceived)}
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "10px 14px",
                        fontFamily: serifFont,
                        fontSize: "14.5px",
                        fontWeight: 700,
                        color: hasRemainingBalance
                          ? LUXURY_PALETTE.redDark
                          : LUXURY_PALETTE.navy,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      Remaining Amount
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        textAlign: "right",
                        fontSize: "15px",
                        fontWeight: 800,
                        color: hasRemainingBalance
                          ? LUXURY_PALETTE.redText
                          : LUXURY_PALETTE.goldText,
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      {hasRemainingBalance ? `₹${formatINR(safeRemaining)}` : "₹0.00 (Paid)"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Spacer */}
            <div style={{ flexGrow: 1 }} />

            {/* Thank You Flourish & Signature / Stamp Footer */}
            <div style={{ textAlign: "center", marginTop: "24px", marginBottom: "8px" }}>
              <p
                style={{
                  fontFamily: serifFont,
                  fontStyle: "italic",
                  fontSize: "22px",
                  color: LUXURY_PALETTE.gold,
                  margin: "0 0 8px 0",
                }}
              >
                Thank You For Your Business!
              </p>
              <p
                style={{
                  fontSize: "10.5px",
                  color: LUXURY_PALETTE.navyLight,
                  margin: "0 auto 18px auto",
                  maxWidth: "520px",
                  lineHeight: 1.45,
                }}
              >
                Thank you for partnering with Digital Dictionary. All services are governed by the
                agreed quotation terms &amp; conditions.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginTop: "6px",
                }}
              >
                <img
                  src="/stamp.png"
                  crossOrigin="anonymous"
                  alt="Digital Dictionary Stamp"
                  style={{
                    width: "145px",
                    height: "auto",
                    transform: "rotate(2deg)",
                    marginBottom: "4px",
                  }}
                />
                <div
                  style={{
                    width: "210px",
                    borderTop: `1px solid ${LUXURY_PALETTE.navy}`,
                    paddingTop: "4px",
                    fontFamily: serifFont,
                    fontStyle: "italic",
                    fontSize: "14px",
                    color: LUXURY_PALETTE.navy,
                  }}
                >
                  Authorized Stamp &amp; Signature
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

BillingPdfTemplate.displayName = "BillingPdfTemplate";
