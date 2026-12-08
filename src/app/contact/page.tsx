import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapPin, Mail, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Harshika Overseas",
  description:
    "Contact Harshika Overseas in Nagpur, Maharashtra, India. Inquire directly via phone/WhatsApp +91 7972548961, email harshikaoversas02@gmail.com, or send a message to our international trade desk.",
  openGraph: {
    title: "Contact Harshika Overseas",
    description:
      "Direct contact details and inquiry desk for Harshika Overseas, Nagpur, Maharashtra, India.",
    url: "https://harshikaoverseas.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
                Direct Communication Channels
              </span>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5] mb-4">
                Contact Harshika Overseas
              </h1>
              <p className="text-[#98b5a3] text-sm sm:text-base leading-relaxed font-light">
                Connect directly with our export desk for product specifications, proforma quotations, container availability, and shipping timelines.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content Grid */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Verified Office & Contact Details */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
                    Official Registered Office
                  </span>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#141e0c]">
                    Nagpur Headquarters
                  </h2>
                </div>

                {/* Office Address Card */}
                <div className="p-6 rounded-2xl bg-white border border-[#e2dbc9] shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#141e0c] text-sm mb-1">
                      Harshika Overseas
                    </h3>
                    <p className="text-xs sm:text-sm text-[#48624a] leading-relaxed">
                      Plot No. 30A, 2nd Floor, <br />
                      Jai Durga Colony, <br />
                      Bhoge Layout, Bhamti, <br />
                      Nagpur, Maharashtra, <br />
                      PIN – 440022, India
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="p-6 rounded-2xl bg-white border border-[#e2dbc9] shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#141e0c] text-sm mb-1">
                      Export Inquiry Email
                    </h3>
                    <a
                      href={`mailto:${COMPANY_DATA.contact.email}`}
                      className="text-xs sm:text-sm text-[#141e0c] font-semibold hover:text-[#a67c1c] transition-colors block"
                    >
                      {COMPANY_DATA.contact.email}
                    </a>
                    <p className="text-[11px] text-[#6c7d62] mt-1">
                      Formal inquiries, quotation requests & spec sheets
                    </p>
                  </div>
                </div>

                {/* Phone & WhatsApp Card */}
                <div className="p-6 rounded-2xl bg-white border border-[#e2dbc9] shadow-sm flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#141e0c] text-sm mb-1">
                      Phone & WhatsApp Support
                    </h3>
                    <a
                      href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-[#141e0c] font-semibold hover:text-[#a67c1c] transition-colors block"
                    >
                      {COMPANY_DATA.contact.whatsapp}
                    </a>
                    <p className="text-[11px] text-[#6c7d62] mt-1">
                      Direct WhatsApp assistance for container rates & order tracking
                    </p>
                  </div>
                </div>


                {/* Statutory Note */}
                <div className="p-4 rounded-xl bg-[#f3ede1] border border-[#e2dbc9] text-xs text-[#48624a] flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#a67c1c] shrink-0" />
                  <span>
                    Government of India MSME (Udyam) Registered:{" "}
                    <strong className="font-mono text-[#141e0c]">{COMPANY_DATA.registrations.udyam}</strong>
                  </span>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
