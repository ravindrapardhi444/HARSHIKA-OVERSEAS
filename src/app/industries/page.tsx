import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { IndustriesServed } from "@/components/sections/IndustriesServed";
import { COMPANY_DATA } from "@/lib/constants/company";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: `Industries & Sectors Served | ${COMPANY_DATA.brandName}`,
  description:
    "Supplying premium rice to global importers, retail supermarket chains, wholesale distributors, food manufacturers, hospitality banquets, and government tenders.",
};

export default function IndustriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Industries Served" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                B2B Buyer Solutions
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Industries & Markets We Serve
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Tailored rice grain specifications, customized bag packaging, and structured shipping schedules aligned with your industry requirements.
              </p>
            </div>
          </div>
        </section>

        <IndustriesServed />

        <section className="py-16 bg-white border-b border-slate-200 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Custom Tenders & Supply Contracts
            </h2>
            <p className="text-slate-600 text-sm">
              We participate in institutional supply tenders and long-term annual volume contracts.
            </p>
            <div className="pt-2">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-800 text-white font-bold text-sm hover:bg-emerald-700 transition-colors shadow-md"
              >
                <span>Submit Institutional RFP</span>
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
