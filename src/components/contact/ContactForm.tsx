"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      // Post to inquiries/contact endpoint
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          companyName: "Direct Contact Form",
          email: formData.email,
          phone: formData.phone,
          country: "Direct Message",
          destinationPort: "Nagpur Office",
          riceVariety: "General Inquiry",
          quantityMetricTons: 1,
          specialInstructions: `Subject: ${formData.subject}\n\nMessage: ${formData.message}`,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message. Please try again or reach out on WhatsApp.");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#cda110]/40 shadow-xl text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#141e0c] text-[#cda110] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif-display text-2xl font-bold text-[#141e0c]">
          Message Sent Successfully!
        </h3>
        <p className="text-sm text-[#48624a] leading-relaxed max-w-md mx-auto">
          Thank you for contacting Harshika Overseas. Our export desk will review your message and respond promptly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
          }}
          className="mt-4 px-6 py-2.5 rounded-full bg-[#141e0c] text-[#fcf5e5] text-xs font-semibold hover:bg-[#2c3f16] transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e2dbc9] shadow-md space-y-4"
    >
      <div>
        <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#141e0c] mb-1">
          Send Us a Message
        </h3>
        <p className="text-xs text-[#6c7d62]">
          Fill in your details below and our team will get in touch with you.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#141e0c] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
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
            placeholder="you@company.com"
            className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#141e0c] mb-1">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 / International code"
            className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141e0c] mb-1">
            Subject *
          </label>
          <input
            type="text"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Inquiry / Partnership topic"
            className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#141e0c] mb-1">
          Message *
        </label>
        <textarea
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please describe your requirement or question..."
          className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-[#cda110]" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-3.5 h-3.5 text-[#cda110]" />
          </>
        )}
      </button>
    </form>
  );
}
