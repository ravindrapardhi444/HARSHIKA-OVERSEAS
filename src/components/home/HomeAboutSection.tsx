import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { ArrowRight, CheckCircle2, ShieldCheck, Factory, Globe } from "lucide-react";
import { COMPANY_DATA } from "@/lib/constants/company";

export function HomeAboutSection() {
  const highlights = [
    "Direct sourcing relationships across prime Indian agrarian belts",
    "Comprehensive portfolio of Basmati and Non-Basmati varieties",
    "Quality-focused optical Sortex grading and strict moisture checks",
    "Export-grade packaging in 25kg, 50kg, BOPP, Jute & Private Label OEM",
    "Customized fulfillment tailored to buyer specifications and discharge ports",
  ];

  return (
    <section className="py-20 bg-white border-b border-[#e2dbc9]/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Showcase: Professional representative photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#141e0c]/10">
              <SafeImage
                src="/images/about/about-harvest.webp"
                alt="Indian Rice Harvesting and Agriculture - Harshika Overseas"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141e0c]/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-[#cda110] block mb-1">
                  Central & Northern India Agrarian Belts
                </span>
                <p className="text-sm font-serif-display font-medium text-[#fcf5e5]">
                  Farmgate procurement and optical Sortex grading
                </p>
              </div>
            </div>

            {/* Floating Trust Card */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-[#141e0c] text-[#fcf5e5] p-4 sm:p-5 rounded-2xl shadow-xl border border-[#cda110]/40 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1d2e11] border border-[#cda110] flex items-center justify-center text-[#cda110] shrink-0 font-bold font-serif-display">
                  HO
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-tight">Harshika Overseas</h4>
                  <p className="text-[11px] text-[#98b5a3] mt-0.5">MSME Reg: {COMPANY_DATA.registrations.udyam}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
                Export Excellence & Integrity
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141e0c] tracking-tight">
                About Harshika Overseas
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#48624a] leading-relaxed">
              Based in Nagpur, Maharashtra, Harshika Overseas is an Indian rice exporter, supplier, and trading firm dedicated to bridging premium Indian agricultural crops with international commercial buyers. Under the leadership of <strong>{COMPANY_DATA.leadership.name}</strong>, our operation focuses on reliable procurement, quality-driven milling standards, and seamless export logistics.
            </p>

            <p className="text-sm text-[#48624a] leading-relaxed">
              Whether you require containerized shipments of aromatic 1121 and 1509 Basmati Rice or high-volume non-basmati staples like IR64 Raw, IR64 Parboiled, and Sona Masoori, we ensure batch-to-batch consistency and customized packaging tailored to your regional market.
            </p>

            {/* Checklist */}
            <div className="space-y-2.5 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#2c3f16]">
                  <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Read About Us Button */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-sm shadow-md transition-all hover:scale-105 border border-[#cda110]/40"
              >
                <span>Read About Us</span>
                <ArrowRight className="w-4 h-4 text-[#cda110]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
