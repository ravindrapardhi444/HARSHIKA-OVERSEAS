import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";
import Link from "next/link";
import {
  ShieldCheck,
  Microscope,
  CheckCircle2,
  FileCheck,
  Eye,
  Sliders,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: `Quality Assurance & Sortex Testing | ${COMPANY_DATA.brandName}`,
  description:
    "Rigorous quality control protocols for export rice: in-house laboratory moisture testing, broken ratio inspection, optical Sortex color grading, and international phytosanitary compliance.",
};

export default function QualityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Quality Assurance & Sortex" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                Zero-Compromise Standards
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Quality Assurance & Testing
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Maintaining international food safety and physical grain parameters through in-house lab analysis and high-precision optical Sortex cleaning.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* 4 Pillars of QA */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">Moisture Control</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Digital moisture analyzers maintain grain moisture strictly at 12.5% max for Basmati and 14.0% max for Non-Basmati to prevent fungal infestation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">Optical Sortex Sorting</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  High-speed CCD cameras and chromatic sensors detect and eject yellow, chalky, peck, and discolored grains instantly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4">
                  <Microscope className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">Purity & Broken Ratio</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Mechanical graders calibrate grain length and enforce broken kernel tolerance strictly within contracted 1%, 5%, or 25% thresholds.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center mb-4">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">Third-Party Inspection</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Pre-shipment inspection by international agencies (SGS, Bureau Veritas, GeoChem) available upon buyer instruction prior to container stuffing.
                </p>
              </div>
            </div>

            {/* QA Checklist */}
            <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12">
              <h3 className="text-2xl font-bold mb-6">Standard Laboratory Inspection Checklist</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Average Grain Length (AGL) Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Broken Grain Percentage Separation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Calibrated Moisture Content Check</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Damaged & Discolored Grain Count</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Foreign Matter & Destoning Inspection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cooking Elongation & Non-Stickiness Test</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
