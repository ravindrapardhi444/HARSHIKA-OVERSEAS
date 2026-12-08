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

export function InquiryForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const initialRiceProduct = resolveProductName(defaultProduct);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    riceProduct: initialRiceProduct,
    quantityMT: "25",
    packaging: "50 kg PP Bags",
    destinationPort: "",
    deliveryTimeline: "Within 30 Days",
    message: "",
  });

  useEffect(() => {
    if (defaultProduct) {
      setFormData((prev) => ({
        ...prev,
        riceProduct: resolveProductName(defaultProduct),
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

    // Form validation
    if (
      !formData.fullName.trim() ||
      !formData.companyName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.country.trim() ||
      !formData.destinationPort.trim() ||
      !formData.quantityMT
    ) {
      setErrorMsg("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          companyName: formData.companyName,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          destinationPort: formData.destinationPort,
          riceVariety: formData.riceProduct,
          quantityMetricTons: Number(formData.quantityMT),
          packagingType: formData.packaging,
          incoterm: "CIF",
          specialInstructions: `Delivery Timeline: ${formData.deliveryTimeline}\nMessage: ${formData.message}`,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to submit inquiry.");
      }

      setSuccessData(json.data);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again or message via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    const whatsappMsg = `Hello Harshika Overseas, I submitted quotation inquiry *${successData.inquiryId}* for ${formData.quantityMT} MT of ${formData.riceProduct} to ${formData.destinationPort} (${formData.country}).`;
    const waUrl = `https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent(
      whatsappMsg
    )}`;

    return (
      <div className="bg-white rounded-3xl border border-[#cda110]/50 shadow-xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#141e0c] text-[#cda110] flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#a67c1c]">
            Inquiry Registered
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#141e0c] mt-1">
            Inquiry Sent Successfully!
          </h3>
          <p className="text-sm text-[#48624a] mt-2">
            Your inquiry reference number is:
          </p>
          <div className="inline-block bg-[#f7f3ec] text-[#141e0c] border border-[#e2dbc9] px-6 py-2.5 rounded-xl font-mono text-xl font-bold mt-3 shadow-inner">
            {successData.inquiryId}
          </div>
        </div>

        <div className="bg-[#fcfbf9] rounded-2xl p-5 border border-[#e2dbc9] text-left text-xs sm:text-sm space-y-2.5 text-[#2c3f16]">
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Name:</span>
            <span className="font-semibold text-[#141e0c]">{formData.fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Company:</span>
            <span className="font-semibold text-[#141e0c]">{formData.companyName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Rice Variety:</span>
            <span className="font-semibold text-[#141e0c]">{formData.riceProduct}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Quantity:</span>
            <span className="font-semibold text-[#141e0c]">{formData.quantityMT} MT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Destination:</span>
            <span className="font-semibold text-[#141e0c]">
              {formData.destinationPort}, {formData.country}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6c7d62]">Packaging:</span>
            <span className="font-semibold text-[#141e0c]">{formData.packaging}</span>
          </div>
        </div>

        <p className="text-xs text-[#6c7d62] leading-relaxed">
          Our international trade team will calculate ocean freight, verify current batch stock, and respond within 24 business hours.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-bold text-xs shadow-md transition-all border border-[#cda110]/40"
          >
            <MessageCircle className="w-4 h-4 text-[#cda110]" />
            <span>Fast Track via WhatsApp</span>
          </a>
          <button
            onClick={() => {
              setSuccessData(null);
              setFormData({
                ...formData,
                message: "",
              });
            }}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#ebe4d5] hover:bg-[#e2dbc9] text-[#141e0c] font-semibold text-xs transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-[#e2dbc9] shadow-xl p-6 sm:p-10 space-y-6"
    >
      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Section 1: Buyer Information */}
      <div>
        <h3 className="font-serif-display text-base font-bold text-[#141e0c] border-b border-[#e2dbc9] pb-2 mb-4 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#a67c1c]" />
          <span>1. Buyer & Company Information</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. John Doe / Ahmed Al-Mansoor"
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="e.g. Al-Madina Commodities Ltd"
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. buyer@company.com"
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Phone / WhatsApp (with country code) *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="e.g. +971 50 123 4567"
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Country *
            </label>
            <input
              type="text"
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              placeholder="e.g. United Arab Emirates, Saudi Arabia, Ghana..."
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Destination Port *
            </label>
            <input
              type="text"
              required
              value={formData.destinationPort}
              onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
              placeholder="e.g. Jebel Ali, Jeddah, Tema, Rotterdam..."
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Rice Product & Requirement */}
      <div>
        <h3 className="font-serif-display text-base font-bold text-[#141e0c] border-b border-[#e2dbc9] pb-2 mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#a67c1c]" />
          <span>2. Product & Requirement Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Rice Product *
            </label>
            <select
              required
              value={formData.riceProduct}
              onChange={(e) => setFormData({ ...formData, riceProduct: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] font-medium focus:outline-none focus:border-[#cda110]"
            >
              <optgroup label="Basmati Rice (6 Varieties)">
                {PRODUCTS_DATA.filter((p) => p.category === "basmati").map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Non-Basmati Rice (5 Varieties)">
                {PRODUCTS_DATA.filter((p) => p.category === "non-basmati").map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Quantity / MT (Metric Tons) *
            </label>
            <input
              type="number"
              min="1"
              required
              value={formData.quantityMT}
              onChange={(e) => setFormData({ ...formData, quantityMT: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
            <span className="text-[11px] text-[#6c7d62] mt-1 block">
              1 FCL (20ft Container) ≈ 25–26 Metric Tons
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Packaging *
            </label>
            <select
              value={formData.packaging}
              onChange={(e) => setFormData({ ...formData, packaging: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            >
              <option value="50 kg PP Bags">50 kg PP Bags (Standard Export)</option>
              <option value="25 kg PP Bags">25 kg PP Bags</option>
              <option value="BOPP Designer Bags (Custom OEM)">BOPP Designer Bags (Custom OEM)</option>
              <option value="Jute / Non-Woven Bags">Jute / Non-Woven Bags</option>
              <option value="Bulk Container Loads">Bulk / Container Loads</option>
              <option value="Private Label Packaging">Private Label Packaging</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Required Delivery Timeline *
            </label>
            <input
              type="text"
              required
              value={formData.deliveryTimeline}
              onChange={(e) => setFormData({ ...formData, deliveryTimeline: e.target.value })}
              placeholder="e.g. Immediate / Within 30 Days / Scheduled Monthly FCL"
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#141e0c] mb-1">
              Message / Specific Requirements
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Specify grain length requirements, broken tolerances, certification demands, or target pricing..."
              className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#e2dbc9]">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-bold text-sm sm:text-base shadow-xl hover:shadow-[0_10px_30px_rgba(20,30,12,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#cda110]/40"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-[#cda110]" />
              <span>Processing Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="w-4 h-4 text-[#cda110]" />
            </>
          )}
        </button>

        <p className="text-center text-xs text-[#6c7d62] mt-3 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#a67c1c]" />
          <span>Your commercial inquiry is kept strictly confidential under MSME compliance.</span>
        </p>
      </div>
    </form>
  );
}
