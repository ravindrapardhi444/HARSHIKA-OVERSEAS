"use client";

import { useState, useEffect } from "react";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
  Building2,
  FileText,
  Loader2,
} from "lucide-react";

function resolveProductName(input: string): string {
  if (!input) return PRODUCTS_DATA[0].name;
  const decoded = decodeURIComponent(input).trim().toLowerCase();
  const matched = PRODUCTS_DATA.find(
    (p) =>
      p.name.toLowerCase() === decoded ||
      p.slug.toLowerCase() === decoded ||
      p.id.toLowerCase() === decoded ||
      (p.legacySlugs && p.legacySlugs.some((ls) => ls.toLowerCase() === decoded))
  );
  return matched ? matched.name : input;
}

export function QuoteForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const initialRiceVariety = resolveProductName(defaultProduct);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    destinationPort: "",
    businessType: "Importer / Wholesaler",
    riceVariety: initialRiceVariety,
    quantityMetricTons: 25,
    incoterm: "CIF",
    packagingType: "50 kg PP Bags",
    targetPricePerTonUSD: "",
    paymentTermPreference: "Letter of Credit (L/C) / Advance TT",
    specialInstructions: "",
  });

  useEffect(() => {
    if (defaultProduct) {
      setFormData((prev) => ({
        ...prev,
        riceVariety: resolveProductName(defaultProduct),
      }));
    }
  }, [defaultProduct]);

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          quantityMetricTons: Number(formData.quantityMetricTons),
          targetPricePerTonUSD: formData.targetPricePerTonUSD
            ? Number(formData.targetPricePerTonUSD)
            : undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to submit quote request.");
      }

      setSuccessData(json.data);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    const whatsappMsg = `Hello ${COMPANY_DATA.brandName}, I submitted quotation request *${successData.inquiryId}* for ${successData.quantityMetricTons} MT of ${successData.riceVariety} to ${successData.destinationPort} (${successData.country}).`;
    const waUrl = `https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent(
      whatsappMsg
    )}`;

    return (
      <div className="bg-white rounded-2xl border border-emerald-200 shadow-xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Submission Confirmed
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Quotation Request Received!
          </h3>
          <p className="text-slate-600 text-sm mt-2">
            Your inquiry has been assigned the tracking reference:
          </p>
          <div className="inline-block bg-slate-100 text-emerald-900 border border-slate-200 px-6 py-2.5 rounded-xl font-mono text-xl font-black mt-3 shadow-inner">
            {successData.inquiryId}
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-left text-xs sm:text-sm space-y-2 text-slate-700">
          <div className="flex justify-between">
            <span className="text-slate-500">Buyer Name:</span>
            <span className="font-semibold">{successData.fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Company:</span>
            <span className="font-semibold">{successData.companyName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Rice Variety:</span>
            <span className="font-semibold text-emerald-800">{successData.riceVariety}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Order Volume:</span>
            <span className="font-semibold">{successData.quantityMetricTons} MT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Destination:</span>
            <span className="font-semibold">
              {successData.destinationPort}, {successData.country} ({successData.incoterm})
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          A confirmation copy has been logged. Our export trade desk will review port freight and issue your formal proforma quote within 24 business hours.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Fast Track via WhatsApp</span>
          </a>
          <button
            onClick={() => {
              setSuccessData(null);
              setFormData({ ...formData, specialInstructions: "" });
            }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-6"
    >
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Section 1: Contact & Company */}
      <div>
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-800" />
          <span>1. Buyer & Company Information</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. John Doe"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="e.g. Al-Madina Trading LLC"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. buyer@company.com"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Phone / WhatsApp Number (with country code) *
            </label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="e.g. +971 50 123 4567"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Destination Country *
            </label>
            <input
              type="text"
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              placeholder="e.g. United Arab Emirates, Saudi Arabia, Ghana..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Destination Discharge Port *
            </label>
            <input
              type="text"
              required
              value={formData.destinationPort}
              onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
              placeholder="e.g. Jebel Ali / Jeddah / Tema / Rotterdam..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Buyer / Business Type
            </label>
            <select
              value={formData.businessType}
              onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            >
              <option value="Importer / Wholesaler">Importer / Wholesaler</option>
              <option value="Retail Chain / Supermarket">Retail Chain / Supermarket</option>
              <option value="Food Manufacturer / Processor">Food Manufacturer / Processor</option>
              <option value="Hospitality & Catering Group">Hospitality & Catering Group</option>
              <option value="Government Tender / Procurement">Government Tender / Procurement</option>
              <option value="Merchant Exporter / Broker">Merchant Exporter / Broker</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 2: Rice Specifications & Volume */}
      <div>
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-800" />
          <span>2. Product & Shipment Details</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Rice Variety *
            </label>
            <select
              required
              value={formData.riceVariety}
              onChange={(e) => setFormData({ ...formData, riceVariety: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white font-medium text-slate-900"
            >
              <optgroup label="Basmati Rice Varieties (9)">
                {PRODUCTS_DATA.filter((p) => p.category === "basmati").map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.variety})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Non-Basmati Rice Varieties (7)">
                {PRODUCTS_DATA.filter((p) => p.category === "non-basmati").map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.variety})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Order Quantity (Metric Tons) *
            </label>
            <input
              type="number"
              min="1"
              required
              value={formData.quantityMetricTons}
              onChange={(e) => setFormData({ ...formData, quantityMetricTons: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">
              1 FCL (20ft Container) ≈ 25–26 Metric Tons
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Delivery Term (Incoterm) *
            </label>
            <select
              value={formData.incoterm}
              onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white font-semibold"
            >
              <option value="CIF">CIF (Cost, Insurance & Freight)</option>
              <option value="FOB">FOB (Free on Board - Indian Port)</option>
              <option value="CFR">CFR (Cost & Freight)</option>
              <option value="EXW">EXW (Ex-Works Factory/Mill)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Packaging Preference *
            </label>
            <select
              value={formData.packagingType}
              onChange={(e) => setFormData({ ...formData, packagingType: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            >
              <option value="50 kg PP Bags">50 kg PP Bags (Standard Export)</option>
              <option value="25 kg PP Bags">25 kg PP Bags</option>
              <option value="BOPP Designer Bags (Custom OEM)">BOPP Designer Bags (Custom OEM)</option>
              <option value="Jute / Non-Woven Bags">Jute / Non-Woven Bags</option>
              <option value="Bulk Container Liner (Loose)">Bulk Container Liner (Loose)</option>
              <option value="Consumer Retail Packs (1kg / 5kg / 10kg)">Consumer Retail Packs (1kg / 5kg / 10kg)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Price USD / Metric Ton (Optional)
            </label>
            <input
              type="number"
              placeholder="e.g. 1050"
              value={formData.targetPricePerTonUSD}
              onChange={(e) => setFormData({ ...formData, targetPricePerTonUSD: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Payment Terms Preference
            </label>
            <input
              type="text"
              value={formData.paymentTermPreference}
              onChange={(e) => setFormData({ ...formData, paymentTermPreference: e.target.value })}
              placeholder="e.g. 100% L/C at Sight, 30% Advance + 70% BL scan..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Special Instructions, Quality Specs, or OEM Branding Notes
            </label>
            <textarea
              rows={3}
              value={formData.specialInstructions}
              onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
              placeholder="Specify any strict moisture limits, broken grain tolerances, certification requirements (SGS, Phytosanitary), or target shipment dates..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating Quotation Sequence...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Submit Export Quotation Request</span>
            </>
          )}
        </button>
        <p className="text-center text-xs text-slate-500 mt-3 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Your commercial inquiry is kept strictly confidential under MSME compliance.</span>
        </p>
      </div>
    </form>
  );
}
