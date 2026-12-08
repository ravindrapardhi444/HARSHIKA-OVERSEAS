import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PackagingSection } from "@/components/sections/PackagingSection";
import { COMPANY_DATA } from "@/lib/constants/company";
import Link from "next/link";
import { Package, Sparkles, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: `Export Packaging & Private Label OEM | ${COMPANY_DATA.brandName}`,
  description:
    "Custom export packaging options: 25kg / 50kg PP bags, high-definition BOPP bags, eco-friendly jute, non-woven, and private label OEM branding.",
};

export default function PackagingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Packaging & Private Label" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                Tailored Export Packaging
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Packaging Solutions & OEM Branding
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Protecting freshness, ensuring transit durability, and empowering international brands with custom OEM labeling and multi-language retail packaging.
              </p>
            </div>
          </div>
        </section>

        <PackagingSection />

        {/* Private Label OEM Details */}
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Custom OEM Program
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Launch Your Private Label Rice Brand
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We assist importers, supermarket chains, and distributors with full OEM packaging services: custom artwork print plates, barcode integration, nutritional fact panels in Arabic, French, Russian, or English, and tamper-evident heat seals.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Multi-Color Gravure / Flexo BOPP Printing</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Full Destination Country Regulatory Labeling</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Batch Number & Expiry Thermal Inkjet Coding</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Palletized & Shrink-Wrapped Container Stacking</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center lg:text-right">
                <Link
                  href="/request-quote"
                  className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all"
                >
                  Inquire for OEM Bagging
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
