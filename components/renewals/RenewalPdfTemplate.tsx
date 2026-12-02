"use client";

import React, { forwardRef, useEffect, useState } from "react";
import { RenewalNotice } from "@/hooks/useRenewals";
import {
  getCachedLuxuryFramePng,
  getCachedLuxuryFramePngSync,
  LUXURY_PALETTE,
} from "@/lib/luxuryPdfArtwork";

interface RenewalPdfTemplateProps {
  renewal: RenewalNotice;
  singlePageMode?: boolean;
}

export const RenewalPdfTemplate = forwardRef<HTMLDivElement, RenewalPdfTemplateProps>(
  ({ renewal, singlePageMode = true }, ref) => {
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

    const formattedSubtotal = Number(renewal.subtotal || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const formattedTax = Number(renewal.taxAmount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const formattedTotal = Number(renewal.totalAmount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    const serifFont = 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif';
    const sansFont = 'Arial, Helvetica, sans-serif';

    return (
      <div
        ref={ref}
        id={`renewal-print-${renewal.id}`}
        style={{
          width: "794px",
          minHeight: singlePageMode ? "1123px" : "auto",
          padding: "42px 54px 36px 54px",
          backgroundColor: LUXURY_PALETTE.paperBg,
          color: LUXURY_PALETTE.navy,
          fontFamily: sansFont,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          margin: "0 auto",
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
            opacity: 0.07,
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
          <div style={{ textAlign: "center", marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "center", marginTop: "-14px", marginBottom: "-10px" }}>
              <img
                src="/logo.png?v=4"
                crossOrigin="anonymous"
                alt="Digital Dictionary Logo"
                style={{ height: "148px", width: "auto", objectFit: "contain" }}
              />
            </div>
            <h1
              style={{
                fontFamily: serifFont,
                fontSize: "26px",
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
                fontSize: "12.5px",
                color: LUXURY_PALETTE.gold,
                margin: "3px 0 0 0",
                letterSpacing: "0.4px",
              }}
            >
              Digital Marketing &amp; Web Design Agency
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
              paddingBottom: "10px",
              marginBottom: "14px",
              borderBottom: `1px solid ${LUXURY_PALETTE.goldLight}`,
              lineHeight: 1.45,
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
          <div style={{ textAlign: "center", marginBottom: "16px" }}>
            <h2
              style={{
                fontFamily: serifFont,
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "2.2px",
                color: LUXURY_PALETTE.navy,
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              RENEWAL NOTICE
            </h2>
          </div>

          {/* Meta Row: Prepared For vs Account Summary */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "16px",
              gap: "20px",
            }}
          >
            <div style={{ flex: 1, fontSize: "12.5px", lineHeight: 1.45 }}>
              <p
                style={{
                  fontFamily: serifFont,
                  fontWeight: 700,
                  fontSize: "13px",
                  color: LUXURY_PALETTE.navy,
                  margin: "0 0 3px 0",
                }}
              >
                Prepared For:
              </p>
              {renewal.companyName && (
                <p
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "13.5px",
                    textTransform: "uppercase",
                    color: LUXURY_PALETTE.goldText,
                  }}
                >
                  {renewal.companyName}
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
                {renewal.clientName || "Valued Client"}
              </p>
              {renewal.addressLine1 && (
                <p style={{ margin: "2px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>
                  {renewal.addressLine1}
                </p>
              )}
              {renewal.addressLine2 && (
                <p style={{ margin: "1px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>
                  {renewal.addressLine2}
                </p>
              )}
            </div>

            <div
              style={{
                textAlign: "right",
                fontSize: "12px",
                lineHeight: 1.6,
                color: LUXURY_PALETTE.navy,
                minWidth: "225px",
              }}
            >
              {renewal.noticeNumber && (
                <p style={{ margin: 0 }}>
                  <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Notice #: </span>
                  <span style={{ fontWeight: 600 }}>{renewal.noticeNumber}</span>
                </p>
              )}
              <p style={{ margin: 0 }}>
                <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Notice Date: </span>
                <span>{renewal.noticeDate}</span>
              </p>
              <p style={{ margin: 0 }}>
                <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Service Cycle: </span>
                <span>{renewal.serviceCycle}</span>
              </p>
              <p style={{ margin: 0 }}>
                <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Renewal Due: </span>
                <span style={{ fontWeight: 700, color: LUXURY_PALETTE.goldText }}>
                  {renewal.renewalDue}
                </span>
              </p>
              <p style={{ margin: 0 }}>
                <span style={{ fontFamily: serifFont, fontWeight: 700 }}>Status: </span>
                <span style={{ fontWeight: 600 }}>{renewal.status}</span>
              </p>
            </div>
          </div>

          {/* Salutation & Friendly Reminder Body */}
          <div style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontFamily: serifFont,
                color: LUXURY_PALETTE.navy,
                fontSize: "13.5px",
                fontWeight: 700,
                marginBottom: "5px",
              }}
            >
              {renewal.salutation || `Dear ${renewal.clientName},`}
            </div>
            <p
              style={{
                color: LUXURY_PALETTE.navyLight,
                fontSize: "11.5px",
                lineHeight: 1.6,
                margin: 0,
                textAlign: "justify",
              }}
            >
              {renewal.messageText}
            </p>
          </div>

          {/* Royal-Navy & Gold Table of Services */}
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
                    color: LUXURY_PALETTE.headerGoldText,
                    fontFamily: serifFont,
                    fontSize: "11.5px",
                    fontWeight: 700,
                    letterSpacing: "0.8px",
                    padding: "10px 14px",
                    textAlign: "left",
                    textTransform: "uppercase",
                    border: `1px solid ${LUXURY_PALETTE.navy}`,
                  }}
                >
                  SERVICE DESCRIPTION
                </th>
                <th
                  style={{
                    color: LUXURY_PALETTE.headerGoldText,
                    fontFamily: serifFont,
                    fontSize: "11.5px",
                    fontWeight: 700,
                    letterSpacing: "0.8px",
                    padding: "10px 14px",
                    textAlign: "right",
                    textTransform: "uppercase",
                    width: "145px",
                    border: `1px solid ${LUXURY_PALETTE.navy}`,
                  }}
                >
                  AMOUNT
                </th>
              </tr>
            </thead>
            <tbody>
              {renewal.items && renewal.items.length > 0 ? (
                renewal.items.map((item, idx) => (
                  <tr key={item.id || idx}>
                    <td
                      style={{
                        padding: "10px 14px",
                        verticalAlign: "top",
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      <div
                        style={{
                          color: LUXURY_PALETTE.navy,
                          fontSize: "12.5px",
                          fontWeight: 700,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.title}
                      </div>
                      {item.description && (
                        <div
                          style={{
                            color: LUXURY_PALETTE.navyLight,
                            fontSize: "11px",
                            lineHeight: 1.4,
                            marginTop: "3px",
                          }}
                        >
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        textAlign: "right",
                        verticalAlign: "top",
                        color: LUXURY_PALETTE.navy,
                        fontSize: "12.5px",
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      }}
                    >
                      ₹
                      {Number(item.amount || 0).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    style={{
                      padding: "10px 14px",
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    <div
                      style={{
                        color: LUXURY_PALETTE.navy,
                        fontSize: "12.5px",
                        fontWeight: 700,
                      }}
                    >
                      Annual Digital Marketing &amp; Web Services
                    </div>
                  </td>
                  <td
                    style={{
                      padding: "10px 14px",
                      textAlign: "right",
                      color: LUXURY_PALETTE.navy,
                      fontSize: "12.5px",
                      fontWeight: 700,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    ₹{formattedTotal}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Right-Aligned Totals Grid */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
            <table
              style={{
                borderCollapse: "collapse",
                minWidth: "280px",
                backgroundColor: "rgba(255, 255, 255, 0.72)",
              }}
            >
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "7px 14px",
                      fontFamily: serifFont,
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      borderTop: "none",
                    }}
                  >
                    Subtotal
                  </td>
                  <td
                    style={{
                      padding: "7px 14px",
                      textAlign: "right",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                      borderTop: "none",
                    }}
                  >
                    ₹{formattedSubtotal}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "7px 14px",
                      fontFamily: serifFont,
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    Tax / GST
                  </td>
                  <td
                    style={{
                      padding: "7px 14px",
                      textAlign: "right",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    ₹{formattedTax}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "8px 14px",
                      fontFamily: serifFont,
                      fontSize: "14px",
                      fontWeight: 700,
                      color: LUXURY_PALETTE.navy,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    Total Amount Due
                  </td>
                  <td
                    style={{
                      padding: "8px 14px",
                      textAlign: "right",
                      fontSize: "15px",
                      fontWeight: 800,
                      color: LUXURY_PALETTE.goldText,
                      border: `1px solid ${LUXURY_PALETTE.goldLight}`,
                    }}
                  >
                    ₹{formattedTotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Terms & Support Callout */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.72)",
              border: `1px solid ${LUXURY_PALETTE.goldLight}`,
              borderLeft: `4px solid ${LUXURY_PALETTE.navy}`,
              padding: "10px 14px",
              borderRadius: "2px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                color: LUXURY_PALETTE.navyLight,
                fontSize: "10.5px",
                lineHeight: 1.5,
              }}
            >
              <strong style={{ color: LUXURY_PALETTE.navy, fontFamily: serifFont }}>
                Payment Terms &amp; Support:
              </strong>{" "}
              {renewal.paymentTerms}
            </div>
          </div>

          <div style={{ flexGrow: 1 }} />

          {/* Thank You Flourish, Sign-off & Stamp */}
          <div style={{ textAlign: "center", marginTop: "8px" }}>
            <p
              style={{
                fontFamily: serifFont,
                fontStyle: "italic",
                fontSize: "20px",
                color: LUXURY_PALETTE.gold,
                margin: "0 0 6px 0",
              }}
            >
              Thank You For Your Business!
            </p>
            <p
              style={{
                color: LUXURY_PALETTE.navyLight,
                fontSize: "10px",
                lineHeight: 1.4,
                margin: "0 auto 12px auto",
                maxWidth: "520px",
              }}
            >
              {renewal.footerNote ||
                "Thank you for choosing Digital Dictionary to scale your digital presence. We value your partnership."}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                paddingTop: "8px",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <div style={{ color: LUXURY_PALETTE.navyLight, fontSize: "11.5px", marginBottom: "2px" }}>
                  Sincerely,
                </div>
                <div
                  style={{
                    fontFamily: serifFont,
                    color: LUXURY_PALETTE.navy,
                    fontSize: "13.5px",
                    fontWeight: 700,
                  }}
                >
                  {renewal.signatoryName || "Arick Biswas"}
                </div>
                <div style={{ color: LUXURY_PALETTE.goldText, fontSize: "11px", marginTop: "1px" }}>
                  {renewal.signatoryDesignation || "Founder & CEO, Digital Dictionary"}
                </div>
              </div>

              <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <img
                  src="/stamp.png"
                  crossOrigin="anonymous"
                  alt="Digital Dictionary Stamp"
                  style={{
                    width: "130px",
                    height: "auto",
                    transform: "rotate(2deg)",
                    marginBottom: "3px",
                  }}
                />
                <div
                  style={{
                    width: "190px",
                    borderTop: `1px solid ${LUXURY_PALETTE.navy}`,
                    paddingTop: "3px",
                    fontFamily: serifFont,
                    fontStyle: "italic",
                    fontSize: "12px",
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

RenewalPdfTemplate.displayName = "RenewalPdfTemplate";
