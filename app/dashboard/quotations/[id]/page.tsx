"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuotations, Quotation } from "@/hooks/useQuotations";
import { useEnquiries, Enquiry } from "@/hooks/useEnquiries";
import { QuotationActions } from "@/components/quotations/QuotationActions";
import { 
  Loader2, 
  UserCircle, 
  Settings2,
  ListChecks,
  PackageCheck,
  Target,
  AlertCircle,
  Clock,
  Banknote,
  LineChart,
  ShieldAlert
} from "lucide-react";
import { format } from "date-fns";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Card, CardContent } from "@/components/ui/card";
import { quotationTemplates } from "@/lib/quotationTemplates";
import { useTemplates } from "@/hooks/useTemplates";
import { getCachedLuxuryFramePng, LUXURY_PALETTE } from "@/lib/luxuryPdfArtwork";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RichEditor } from "@/components/ui/rich-editor";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function QuotationDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { quotations, loading: quotationsLoading, updateQuotation } = useQuotations();
  const { enquiries, loading: enquiriesLoading, updateEnquiry } = useEnquiries();
  const { templates, loading: templatesLoading } = useTemplates();
  
  const [quotation, setQuotation] = useState<Quotation | null>(null);
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  const [formData, setFormData] = useState({
    companyName: "",
    customerName: "",
    mobileNumber: "",
    email: "",
    address: "",
    quotationDate: "",
    serviceType: "",
    price: "",
    requirements: "",
    servicePackage: "",
    projectDeliverables: "",
    importantNote: "",
    scheduleTimeFrame: "",
    projectPaymentTerms: "",
    sampleOrCaseStudies: "",
    termsAndConditions: ""
  });
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!quotationsLoading && !enquiriesLoading && !templatesLoading) {
      const foundQuote = quotations.find((q) => q.id === id);
      if (foundQuote) {
        setQuotation(foundQuote);
        const foundEnquiry = enquiries.find((e) => e.id === foundQuote.enquiryId);
        if (foundEnquiry) {
          setEnquiry(foundEnquiry);
          
          if (!isDirty) {
            const currentTemplate = templates.find(t => t.id === foundQuote.serviceType);
            
            const createdDateStr = foundQuote.createdAt?.seconds 
               ? new Date(foundQuote.createdAt.seconds * 1000).toISOString().split('T')[0]
               : new Date().toISOString().split('T')[0];

            setFormData({
              companyName: foundEnquiry.companyName || "",
              customerName: foundQuote.customerName,
              mobileNumber: foundEnquiry.mobileNumber || "",
              email: foundEnquiry.email || "",
              address: foundEnquiry.address || "",
              quotationDate: foundQuote.quotationDate || createdDateStr,
              serviceType: foundQuote.serviceType,
              price: foundQuote.price.toString(),
              requirements: foundEnquiry.requirements || "",
              servicePackage: foundQuote.customTemplate?.servicePackage ?? currentTemplate?.servicePackage ?? "",
              projectDeliverables: foundQuote.customTemplate?.projectDeliverables ?? currentTemplate?.projectDeliverables ?? "",
              importantNote: foundQuote.customTemplate?.importantNote ?? currentTemplate?.importantNote ?? "",
              scheduleTimeFrame: foundQuote.customTemplate?.scheduleTimeFrame ?? currentTemplate?.scheduleTimeFrame ?? "",
              projectPaymentTerms: foundQuote.customTemplate?.projectPaymentTerms ?? currentTemplate?.projectPaymentTerms ?? "",
              sampleOrCaseStudies: foundQuote.customTemplate?.sampleOrCaseStudies ?? currentTemplate?.sampleOrCaseStudies ?? "",
              termsAndConditions: foundQuote.customTemplate?.termsAndConditions ?? currentTemplate?.termsAndConditions ?? "",
            });
          }
        }
      }
    }
  }, [id, quotations, enquiries, templates, quotationsLoading, enquiriesLoading, templatesLoading, isDirty]);

  const handleDownloadPdf = async () => {
    if (!printRef.current || !quotation) return;
    
    try {
      setIsGeneratingPdf(true);
      const element = printRef.current;
      
      const wmImg = document.getElementById('watermark-img') as HTMLImageElement;
      let wmBase64 = '';
      let wmWidth = 0;
      let wmHeight = 0;
      if (wmImg && wmImg.complete) {
        const canvas = document.createElement('canvas');
        canvas.width = wmImg.naturalWidth;
        canvas.height = wmImg.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.filter = 'grayscale(100%) opacity(10%)';
          ctx.drawImage(wmImg, 0, 0);
          wmBase64 = canvas.toDataURL('image/png');
          wmWidth = wmImg.naturalWidth;
          wmHeight = wmImg.naturalHeight;
        }
      }
      
      const frameBase64 = await getCachedLuxuryFramePng();
      const html2pdf = (await import('html2pdf.js')).default;
      
      const opt: any = {
        margin: [12, 0, 12, 0],
        filename: `${quotation.serialNumber}_Quotation.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false, windowWidth: 794 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] }
      };
      
      await (html2pdf().set(opt).from(element).toPdf().get('pdf').then((pdf: any) => {
        const totalPages = pdf.internal.getNumberOfPages();
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        for (let i = 1; i <= totalPages; i++) {
          pdf.setPage(i);
          
          if (frameBase64) {
            pdf.addImage(frameBase64, 'PNG', 0, 0, pdfWidth, pdfHeight);
          } else {
            pdf.setDrawColor(197, 160, 89);
            pdf.setLineWidth(0.5);
            pdf.rect(6, 6, pdfWidth - 12, pdfHeight - 12);
          }
          
          if (wmBase64 && wmWidth > 0) {
            const w = 135;
            const h = (wmHeight * w) / wmWidth;
            pdf.addImage(wmBase64, 'PNG', (pdfWidth - w) / 2, (pdfHeight - h) / 2, w, h);
          }
        }
      }) as any).save();
      
      setIsGeneratingPdf(false);
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setIsDirty(true);
  };

  const handleServiceTypeChange = (val: string | null) => {
    if (!val) return;
    setFormData(prev => ({ ...prev, serviceType: val }));
    setIsDirty(true);
  };

  const handleSave = async () => {
    if (!quotation || !enquiry) return;
    setIsSaving(true);
    try {
      await updateQuotation(quotation.id, {
        customerName: formData.customerName,
        serviceType: formData.serviceType as any,
        price: Number(formData.price),
        quotationDate: formData.quotationDate,
        customTemplate: {
          servicePackage: formData.servicePackage,
          projectDeliverables: formData.projectDeliverables,
          importantNote: formData.importantNote,
          scheduleTimeFrame: formData.scheduleTimeFrame,
          projectPaymentTerms: formData.projectPaymentTerms,
          sampleOrCaseStudies: formData.sampleOrCaseStudies,
          termsAndConditions: formData.termsAndConditions,
        }
      });
      await updateEnquiry(quotation.enquiryId, {
        companyName: formData.companyName,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        address: formData.address,
        requirements: formData.requirements
      });
      setIsDirty(false);
      toast.success("Quotation updated successfully");
    } catch (err) {
      toast.error("Failed to update quotation");
    } finally {
      setIsSaving(false);
    }
  };

  if (quotationsLoading || enquiriesLoading) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!quotation || !enquiry) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center space-y-4">
        <p className="text-muted-foreground">Quotation not found.</p>
        <button 
          onClick={() => router.push("/dashboard/quotations")}
          className="text-primary hover:underline"
        >
          Return to Quotations
        </button>
      </div>
    );
  }

  const currentTemplate = templates.find(t => t.id === formData.serviceType);

  const headingStyle = {
    color: LUXURY_PALETTE.navy,
    fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif',
    fontWeight: "700",
    letterSpacing: "1px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    borderBottom: `1px solid ${LUXURY_PALETTE.goldLight}`,
    paddingBottom: "4px",
    pageBreakAfter: "avoid" as const,
    breakAfter: "avoid" as const
  };

  return (
    <div className="space-y-6 pb-12 -mt-6 -mx-6 bg-muted/30 min-h-screen">
      <QuotationActions 
        quotation={quotation} 
        enquiry={enquiry} 
        onDownloadPdf={handleDownloadPdf}
        isGeneratingPdf={isGeneratingPdf}
      />
      
      <div className="max-w-6xl mx-auto px-6 space-y-6 mt-6 print:hidden">
        
        {isDirty && (
          <div className="flex justify-end animate-in fade-in slide-in-from-top-4 duration-300">
            <Button onClick={handleSave} disabled={isSaving} className="gap-2">
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </div>
        )}

        {/* Customer Information Card */}
        <div className="bg-background rounded-xl p-6 shadow-sm border border-border">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Customer information</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Quotation {quotation.serialNumber} • {quotation.serviceType}
              </p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium border border-border">
                {quotation.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Company name</label>
              <Input 
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Customer name <span className="text-destructive">*</span></label>
              <Input 
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Mobile number <span className="text-destructive">*</span></label>
              <Input 
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Email address</label>
              <Input 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Address</label>
              <Input 
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Quotation Date</label>
              <Input 
                name="quotationDate"
                type="date"
                value={formData.quotationDate}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
        </div>

        {/* Service Details Card */}
        <div className="bg-background rounded-xl p-6 shadow-sm border border-border">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Service details</h2>
            <p className="text-sm text-muted-foreground mt-1">Information from the original enquiry</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Service type</label>
              <Select value={formData.serviceType} onValueChange={handleServiceTypeChange}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SEO">SEO</SelectItem>
                  <SelectItem value="Premium SEO">Premium SEO</SelectItem>
                  <SelectItem value="Website Development">Website Development</SelectItem>
                  <SelectItem value="AI Leads">AI Leads</SelectItem>
                  <SelectItem value="Software Solutions">Software Solutions</SelectItem>
                  <SelectItem value="Google Ads / Meta Ads">Google Ads / Meta Ads</SelectItem>
                  <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                  <SelectItem value="Premium Digital Marketing">Premium Digital Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Quoted Price (₹)</label>
              <Input 
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Requirements & Scope</label>
            <RichEditor 
              value={formData.requirements}
              onChange={(val) => {
                setFormData(prev => ({ ...prev, requirements: val }));
                setIsDirty(true);
              }}
              className="bg-background min-h-[100px]"
            />
          </div>
        </div>

        {/* Quotation Template Details Card */}
        <div className="bg-background rounded-xl p-6 shadow-sm border border-border">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Quotation Template Details</h2>
            <p className="text-sm text-muted-foreground mt-1">Customize the deliverables, terms, and sections for this specific quotation.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Service Package Includes</label>
              <RichEditor 
                value={formData.servicePackage}
                onChange={(val) => { setFormData(prev => ({ ...prev, servicePackage: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Project Deliverables</label>
              <RichEditor 
                value={formData.projectDeliverables}
                onChange={(val) => { setFormData(prev => ({ ...prev, projectDeliverables: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Important Note</label>
              <RichEditor 
                value={formData.importantNote}
                onChange={(val) => { setFormData(prev => ({ ...prev, importantNote: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Schedule Time Frame & Project Duration</label>
              <RichEditor 
                value={formData.scheduleTimeFrame}
                onChange={(val) => { setFormData(prev => ({ ...prev, scheduleTimeFrame: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Project Payment Terms</label>
              <RichEditor 
                value={formData.projectPaymentTerms}
                onChange={(val) => { setFormData(prev => ({ ...prev, projectPaymentTerms: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Sample or Case Studies</label>
              <RichEditor 
                value={formData.sampleOrCaseStudies}
                onChange={(val) => { setFormData(prev => ({ ...prev, sampleOrCaseStudies: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Terms & Conditions</label>
              <RichEditor 
                value={formData.termsAndConditions}
                onChange={(val) => { setFormData(prev => ({ ...prev, termsAndConditions: val })); setIsDirty(true); }}
                className="bg-background min-h-[100px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden PDF Template (also used for Printing) */}
      <img id="watermark-img" src="/watermark.png" style={{ display: 'none' }} crossOrigin="anonymous" alt="watermark hidden" />
      <style type="text/css">
        {`
          @media print { @page { margin: 0; } }
          .pdf-rich-body p {
            margin: 0 0 4px 0;
            line-height: 1.45;
          }
          .pdf-rich-body ul, .pdf-rich-body ol {
            margin: 2px 0 6px 0;
            padding-left: 18px;
          }
          .pdf-rich-body li {
            margin: 0 0 2px 0;
            line-height: 1.4;
          }
          .pdf-rich-body p, .pdf-rich-body li, .pdf-rich-body tr {
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .pdf-rich-body h1, .pdf-rich-body h2, .pdf-rich-body h3, .pdf-rich-body h4 {
            page-break-after: avoid;
            break-after: avoid;
          }
        `}
      </style>
      <div className="absolute top-0 left-0 -z-50 opacity-0 pointer-events-none print:static print:opacity-100 print:z-auto print:pointer-events-auto overflow-hidden h-0 print:h-auto print:overflow-visible">
        <div ref={printRef} className="print:block w-[794px] print:w-full" style={{ backgroundColor: "#ffffff", color: LUXURY_PALETTE.navy, fontFamily: "Arial, Helvetica, sans-serif", paddingBottom: "1px", boxSizing: "border-box" }}>
          <div style={{ padding: "0 15mm" }}>
            {/* Centered Prestigious Header */}
            <div style={{ textAlign: "center", marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "center", marginTop: "-12px", marginBottom: "-10px" }}>
                <img src="/logo.png?v=4" crossOrigin="anonymous" alt="Digital Dictionary Logo" style={{ height: "165px", width: "auto", objectFit: "contain" }} />
              </div>
              <h1 style={{ fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif', fontSize: "25px", fontWeight: 700, letterSpacing: "2px", color: LUXURY_PALETTE.navy, margin: 0, lineHeight: 1.15 }}>
                DIGITAL DICTIONARY
              </h1>
              <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: "12px", color: LUXURY_PALETTE.gold, margin: "3px 0 0 0", letterSpacing: "0.4px" }}>
                Crafting Digital Growth, Inspiring Brands
              </p>
            </div>

            {/* 2-Column Contact Strip */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11px", color: LUXURY_PALETTE.navy, paddingBottom: "10px", marginBottom: "12px", borderBottom: `1px solid ${LUXURY_PALETTE.goldLight}`, lineHeight: 1.45 }}>
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontWeight: 600 }}>+91 6291111428 • +91 6297868104 (Office)</p>
                <p style={{ margin: 0 }}>www.digitaldictionary.in</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: 0, fontWeight: 600 }}>admin07digitaldictionary@gmail.com</p>
                <p style={{ margin: 0 }}>Neelkamal Shopping Plaza, D.L.Roy Sarani, Siliguri, WB 734001</p>
              </div>
            </div>

            {/* Centered QUOTATION Title */}
            <div style={{ textAlign: "center", marginBottom: "14px" }}>
              <h2 style={{ fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", "Times New Roman", serif', fontSize: "28px", fontWeight: 700, letterSpacing: "2.4px", color: LUXURY_PALETTE.navy, margin: 0, lineHeight: 1.1 }}>
                QUOTATION
              </h2>
            </div>

            {/* Customer & Meta Two-Column Row */}
            <div className="mb-5" style={{ pageBreakInside: 'avoid', breakInside: 'avoid', display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "24px" }}>
              <div style={{ flex: 1, fontSize: "12.5px", lineHeight: 1.5 }}>
                <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: "13.5px", color: LUXURY_PALETTE.navy, margin: "0 0 4px 0" }}>
                  Client Name:
                </p>
                {formData.companyName && <p style={{ fontSize: "14px", fontWeight: 700, textTransform: "uppercase", margin: 0, color: LUXURY_PALETTE.goldText }}>{formData.companyName}</p>}
                <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, textTransform: "uppercase", color: LUXURY_PALETTE.navy }}>
                  {formData.customerName || "Customer Name"}
                </p>
                {formData.email && <p style={{ margin: "2px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>{formData.email}</p>}
                <p style={{ margin: "1px 0 0 0", fontSize: "11.5px", color: LUXURY_PALETTE.navyLight }}>{formData.mobileNumber || "NO NUMBER PROVIDED"}</p>
                {formData.address && <p style={{ margin: "3px 0 0 0", textTransform: "uppercase", whiteSpace: "pre-wrap", color: LUXURY_PALETTE.navyLight, fontSize: "10.5px" }}>{formData.address}</p>}
              </div>
              <div style={{ textAlign: "right", fontSize: "12.5px", lineHeight: 1.7, color: LUXURY_PALETTE.navy, minWidth: "200px" }}>
                <p style={{ margin: 0 }}>
                  <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700 }}>Date: </span>
                  <span>{formData.quotationDate ? new Date(formData.quotationDate).toLocaleDateString('en-GB').replace(/\//g, '-') : new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}</span>
                </p>
                <p style={{ margin: 0 }}>
                  <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700 }}>Quote #: </span>
                  <span style={{ fontWeight: 600 }}>{quotation.serialNumber}</span>
                </p>
              </div>
            </div>

            {/* Service Title Bar */}
            <div className="mb-4" style={{ pageBreakInside: 'avoid', breakInside: 'avoid', pageBreakAfter: 'avoid', breakAfter: 'avoid', backgroundColor: LUXURY_PALETTE.navy, padding: "8px 14px", borderRadius: "2px" }}>
              <h2 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: "15px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", margin: 0, color: LUXURY_PALETTE.headerGoldText, display: "flex", alignItems: "center", gap: "8px" }}>
                <Settings2 size={18} /> {currentTemplate?.id || `${formData.serviceType.toUpperCase()} SERVICE`}
              </h2>
            </div>

            {/* Boilerplate or Requirements */}
            <>
              <div className="mb-4 pdf-rich-body">
                <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                  <ListChecks size={16} /> REQUIREMENTS & SCOPE
                </h4>
                <div 
                  className="text-xs whitespace-pre-wrap" 
                  style={{ color: LUXURY_PALETTE.navy }} 
                  dangerouslySetInnerHTML={{ __html: (formData.requirements || "No specific requirements provided.").replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }}
                />
              </div>

              {formData.servicePackage && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <PackageCheck size={16} /> SERVICE PACKAGE INCLUDES
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.servicePackage.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              {formData.projectDeliverables && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <Target size={16} /> PROJECT DELIVERABLES
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.projectDeliverables.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              {formData.importantNote && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <AlertCircle size={16} /> IMPORTANT NOTE
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.importantNote.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              {formData.scheduleTimeFrame && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <Clock size={16} /> SCHEDULE TIME FRAME & PROJECT DURATION
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.scheduleTimeFrame.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              
              {formData.projectPaymentTerms && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <Banknote size={16} /> PROJECT PAYMENT TERMS
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.projectPaymentTerms.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              {formData.sampleOrCaseStudies && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <LineChart size={16} /> SAMPLE OR CASE STUDIES
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.sampleOrCaseStudies.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
              {formData.termsAndConditions && (
                <div className="mb-4 pdf-rich-body">
                  <h4 className="text-sm font-bold uppercase mb-2" style={headingStyle}>
                    <ShieldAlert size={16} /> TERMS & CONDITIONS
                  </h4>
                  <div className="text-xs whitespace-pre-wrap" style={{ color: LUXURY_PALETTE.navy }} dangerouslySetInnerHTML={{ __html: formData.termsAndConditions.replace(/color:\s*(#000000|black|rgb\(0,\s*0,\s*0\))/gi, "color: #0F2952") }} />
                </div>
              )}
            </>
            
            {/* Footer Container (keeps Amount, Bank Details, Thank You, and Stamp together) */}
            <div style={{ pageBreakInside: 'avoid', breakInside: 'avoid', marginTop: '1.5rem' }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "20px", paddingTop: "18px", borderTop: `1px solid ${LUXURY_PALETTE.goldLight}`, gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", padding: "8px 14px", border: `1px solid ${LUXURY_PALETTE.goldLight}`, backgroundColor: LUXURY_PALETTE.paperBg, borderRadius: "4px" }}>
                    <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: "16px", fontWeight: 700, color: LUXURY_PALETTE.navy }}>Total Quoted Amount:</span>
                    <span style={{ fontSize: "20px", fontWeight: 900, color: LUXURY_PALETTE.goldText }}>₹ {Number(formData.price).toLocaleString("en-IN")}/-</span>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <div style={{ color: LUXURY_PALETTE.navy, backgroundColor: LUXURY_PALETTE.paperBg, border: `1px solid ${LUXURY_PALETTE.goldLight}`, width: "285px", padding: "10px 12px", borderRadius: "4px", fontSize: "12px", lineHeight: 1.45 }}>
                      <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, margin: "0 0 3px 0", color: LUXURY_PALETTE.goldText }}>Bank Details:</p>
                      <p style={{ margin: 0, fontWeight: 700 }}>Digital Dictionary</p>
                      <p style={{ margin: 0 }}>Axis Bank Bagdogra Branch</p>
                      <p style={{ margin: 0 }}>Account No: <span style={{ fontWeight: 700 }}>926020029844176</span></p>
                      <p style={{ margin: 0 }}>IFSC Code: <span style={{ fontWeight: 700 }}>UTIB0005857</span></p>
                    </div>
                    <div style={{ padding: "6px", border: `1px solid ${LUXURY_PALETTE.goldLight}`, backgroundColor: "#ffffff", borderRadius: "4px" }}>
                      <img src="/QR.jpeg" crossOrigin="anonymous" alt="QR Code" style={{ width: "86px", height: "86px", display: "block", objectFit: "contain" }} />
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <img src="/stamp.png" crossOrigin="anonymous" alt="Digital Dictionary Stamp" style={{ width: "145px", height: "auto", transform: "rotate(2deg)", marginBottom: "4px" }} />
                  <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: "italic", fontSize: "13px", fontWeight: 600, margin: "4px 0 0 0", color: LUXURY_PALETTE.navy, borderTop: `1px solid ${LUXURY_PALETTE.navy}`, paddingTop: "4px", width: "200px" }}>
                    Authorized Stamp &amp; Signature
                  </p>
                </div>
              </div>

              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <p style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: "italic", fontSize: "20px", color: LUXURY_PALETTE.gold, margin: "0 0 4px 0" }}>
                  Thank You For Your Business!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
