import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { COMPANY_DATA } from "@/lib/constants/company";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: `10-Step Processing Flow | ${COMPANY_DATA.brandName}`,
  description:
    "Learn about our 10-step precision rice processing methodology: procurement, pre-cleaning, destoning, grading, optical Sortex sorting, polishing, quality testing, and container stuffing.",
};

export default function ProcessingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "10-Step Processing Flow" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                Standard Operating Procedure
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Precision Rice Milling & Processing Flow
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Detailed step-by-step breakdown of how raw paddy transforms into export-grade, Sortex-cleaned Basmati and Non-Basmati rice.
              </p>
            </div>
          </div>
        </section>

        <ProcessTimeline />

        {/* Call to action */}
        <section className="py-16 bg-white border-b border-slate-200 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Need Specific Milling or Broken Grain Tolerances?
            </h2>
            <p className="text-slate-600 text-sm">
              We customize moisture thresholds, polishing intensity, and broken grain calibration according to your country’s import guidelines.
            </p>
            <div className="pt-2">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-800 text-white font-bold text-sm hover:bg-emerald-700 transition-colors shadow-md"
              >
                <span>Request Custom Milling Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
