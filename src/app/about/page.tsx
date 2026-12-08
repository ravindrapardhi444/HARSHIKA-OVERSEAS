import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import { COMPANY_DATA } from "@/lib/constants/company";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";
import { IndustriesServed } from "@/components/sections/IndustriesServed";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Wheat,
  Send,
  Building,
  Target,
  Compass,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Harshika Overseas | Indian Rice Exporter",
  description:
    "Harshika Overseas is an Indian rice exporter and supplier based in Nagpur, Maharashtra. Learn about our direct sourcing, quality processing, sustainable farmer partnerships, and export focus.",
  openGraph: {
    title: "About Harshika Overseas | Indian Rice Exporter",
    description:
      "Learn about Harshika Overseas' rice sourcing, 10-step processing, sustainable farmer relationships, and global supply capabilities.",
    url: "https://harshikaoverseas.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
                Company & Sourcing Philosophy
              </span>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5] mb-4">
                About Harshika Overseas
              </h1>
              <p className="text-[#98b5a3] text-sm sm:text-base leading-relaxed font-light">
                {COMPANY_DATA.tagline} — {COMPANY_DATA.subTagline}
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Who We Are & Executive Summary */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#e2dbc9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
                    Who We Are
                  </span>
                  <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#141e0c] tracking-tight">
                    Dedicated Sourcing & Supply Partner in Central India
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#48624a] leading-relaxed">
                  {COMPANY_DATA.aboutText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f3ec] border border-[#e2dbc9]/70 text-xs text-[#2c3f16]">
                    <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                    <span>Direct Farmgate Procurement</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f3ec] border border-[#e2dbc9]/70 text-xs text-[#2c3f16]">
                    <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                    <span>Optical Sortex Grading</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f3ec] border border-[#e2dbc9]/70 text-xs text-[#2c3f16]">
                    <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                    <span>Flexible 25kg & 50kg Bagging</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f3ec] border border-[#e2dbc9]/70 text-xs text-[#2c3f16]">
                    <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                    <span>Containerized Ocean Logistics</span>
                  </div>
                </div>
              </div>

              {/* Leadership & Entity Card */}
              <div className="lg:col-span-5">
                <div className="bg-[#fcfbf9] rounded-3xl p-6 sm:p-8 border border-[#e2dbc9] shadow-sm space-y-6">
                  <div className="flex items-center gap-3.5 border-b border-[#e2dbc9] pb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#141e0c] text-[#cda110] border border-[#cda110]/40 flex items-center justify-center font-bold font-serif-display text-lg shadow-sm">
                      HO
                    </div>
                    <div>
                      <h3 className="font-serif-display font-bold text-[#141e0c] text-base">
                        {COMPANY_DATA.leadership.name}
                      </h3>
                      <p className="text-xs text-[#a67c1c] font-semibold">
                        {COMPANY_DATA.leadership.designation}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[#48624a] space-y-3 leading-relaxed">
                    <p>
                      Registered legal entity: <strong>{COMPANY_DATA.legalName}</strong>.
                    </p>
                    <p>
                      Government of India MSME (Udyam) Registration:{" "}
                      <strong className="font-mono text-[#141e0c]">{COMPANY_DATA.registrations.udyam}</strong>.
                    </p>
                    <p>
                      Registered Office: {COMPANY_DATA.officeAddress.fullFormatted}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/inquire"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#141e0c] text-[#fcf5e5] font-semibold text-xs hover:bg-[#2c3f16] transition-colors shadow-sm"
                    >
                      <span>Connect with Export Desk</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#cda110]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: What We Supply & Sourcing Approach */}
        <section className="py-16 sm:py-20 bg-[#f7f3ec] border-b border-[#e2dbc9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              <div className="p-8 rounded-3xl bg-white border border-[#e2dbc9] shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#141e0c] text-[#cda110] flex items-center justify-center">
                  <Wheat className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#141e0c]">
                  What We Supply
                </h3>
                <p className="text-sm text-[#48624a] leading-relaxed">
                  Our portfolio is organized into two primary pillars:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#2c3f16]">
                  <li>
                    <strong>Basmati Rice:</strong> 1121 White Sella, 1121 Golden Sella, 1121 Steam, 1509 White Sella, 1509 Golden Sella, 1509 Steam. Known for extra-long elongation and aromatic elegance.
                  </li>
                  <li>
                    <strong>Non-Basmati Rice:</strong> IR64 Raw Rice (5% Broken), IR64 Parboiled Rice (5% Broken), Kali Mooch Heritage Rice, Sona Masoori, and Swarna Rice. Demanded for versatile cooking and competitive bulk economics.
                  </li>
                </ul>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-[#e2dbc9] shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#141e0c] text-[#cda110] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#141e0c]">
                  Our Sourcing Approach
                </h3>
                <p className="text-sm text-[#48624a] leading-relaxed">
                  We procure directly from verified farmers and primary milling clusters across Maharashtra, Madhya Pradesh, Punjab, and Haryana. By reducing unnecessary intermediary layers, we verify the origin of each grain batch, inspect moisture before intake, and ensure that only clean, uniform grains enter the milling pipeline.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Mission & Vision */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#e2dbc9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#fcfbf9] rounded-3xl p-8 border border-[#e2dbc9] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#141e0c] text-[#cda110] flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#141e0c]">Our Mission</h3>
                <p className="text-xs sm:text-sm text-[#48624a] leading-relaxed">
                  {COMPANY_DATA.mission}
                </p>
              </div>

              <div className="bg-[#fcfbf9] rounded-3xl p-8 border border-[#e2dbc9] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#141e0c] text-[#cda110] flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#141e0c]">Our Vision</h3>
                <p className="text-xs sm:text-sm text-[#48624a] leading-relaxed">
                  {COMPANY_DATA.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: 10-Step Processing Flow (Relocated from Home) */}
        <div id="processing">
          <ProcessTimeline />
        </div>

        {/* Section 5: Sustainability & Farmer Partnerships (Relocated from Home) */}
        <div id="sustainability">
          <SustainabilitySection />
        </div>

        {/* Section 6: Industries & Global Markets We Supply (Relocated from Home) */}
        <div id="industries">
          <IndustriesServed />
        </div>

        {/* Bottom CTA */}
        <section className="py-16 bg-[#141e0c] text-[#fcf5e5] border-t border-[#344622]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h3 className="font-serif-display text-2xl sm:text-4xl font-bold">
              Looking for a Trusted Rice Supply Partner in India?
            </h3>
            <p className="text-sm sm:text-base text-[#98b5a3] max-w-2xl mx-auto font-light">
              Connect with our international trade desk to request specifications, packaging options, and FOB or CIF container price estimates.
            </p>
            <div className="pt-2">
              <Link
                href="/inquire"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm shadow-xl transition-all"
              >
                <span>Request Rate Quotation</span>
                <Send className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
