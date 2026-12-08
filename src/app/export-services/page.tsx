import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";
import Link from "next/link";
import {
  Ship,
  FileCheck2,
  DollarSign,
  Package,
  Layers,
  ArrowRight,
  ShieldCheck,
  Globe2,
} from "lucide-react";

export const metadata = {
  title: `Export Services & Trade Logistics | ${COMPANY_DATA.brandName}`,
  description:
    "Comprehensive global rice export solutions: ocean container freight, full shipping documentation, CIF/FOB competitive quotes, flexible commercial terms, and OEM packaging.",
};

const serviceIcons = [Ship, FileCheck2, DollarSign, Globe2, Package, Layers];

export default function ExportServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Export Services & Logistics" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                End-to-End Trade Management
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Export Services & Global Logistics
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Streamlining global rice procurement through reliable containerized shipping, comprehensive export documentation, and responsive customer coordination.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {COMPANY_DATA.exportServices.map((service, idx) => {
                const Icon = serviceIcons[idx % serviceIcons.length];
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-800 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-2xl font-bold">Require CIF Quotation to Your Port?</h3>
                <p className="text-emerald-200 text-sm">
                  Our freight team coordinates with major ocean lines to deliver competitive freight rates.
                </p>
              </div>
              <Link
                href="/request-quote"
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-md transition-all shrink-0"
              >
                Request Port Quote
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
