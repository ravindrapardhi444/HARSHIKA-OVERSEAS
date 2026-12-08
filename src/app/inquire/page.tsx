import { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { Loader2, Sparkles, ShieldCheck, Phone, Mail } from "lucide-react";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata: Metadata = {
  title: "Request a Rice Export Quote | Harshika Overseas",
  description:
    "Tell us what you need. Share your rice specification, quantity and destination requirements and our export team will provide a formal proforma quote.",
  openGraph: {
    title: "Request a Rice Export Quote | Harshika Overseas",
    description:
      "Request containerized export quotations for Indian Basmati and Non-Basmati rice from Harshika Overseas.",
    url: "https://harshikaoverseas.com/inquire",
  },
};

function InquireFormWrapper({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  const defaultProduct = searchParams?.product || "";
  return <InquiryForm defaultProduct={defaultProduct} />;
}

export default function InquirePage({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "Inquire Now" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              International Trade Desk
            </span>
            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#fcf5e5]">
              Tell Us What You Need
            </h1>
            <p className="text-[#98b5a3] text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Share your rice specification, quantity and destination requirements and our team will get back to you.
            </p>
          </div>
        </section>

        {/* Form Container */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <Suspense
            fallback={
              <div className="p-12 text-center bg-white rounded-3xl border border-[#e2dbc9] shadow-sm flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#a67c1c] animate-spin mb-3" />
                <p className="text-[#48624a] text-sm font-medium">Loading Inquiry Portal...</p>
              </div>
            }
          >
            <InquireFormWrapper searchParams={searchParams} />
          </Suspense>

          {/* Quick Help Contacts */}
          <div className="mt-8 text-center text-xs text-[#6c7d62] space-y-2">
            <p>
              Prefer direct messaging? Reach out on WhatsApp:{" "}
              <a
                href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#141e0c] font-bold hover:underline"
              >
                {COMPANY_DATA.contact.whatsapp}
              </a>{" "}
              or email{" "}
              <a
                href={`mailto:${COMPANY_DATA.contact.email}`}
                className="text-[#141e0c] font-bold hover:underline"
              >
                {COMPANY_DATA.contact.email}
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
