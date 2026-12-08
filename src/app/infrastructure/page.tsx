import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InfrastructureSection } from "@/components/sections/InfrastructureSection";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Infrastructure & Warehousing | ${COMPANY_DATA.brandName}`,
  description:
    "Explore our high-capacity rice milling facilities, Sortex grading lines, and moisture-controlled warehousing in Central India.",
};

export default function InfrastructurePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Infrastructure & Warehousing" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                Technical Capacity
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Processing Infrastructure & Warehousing
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Strategic processing hub located in Nagpur, Maharashtra, connected to major dry ports and ocean container terminals for seamless export dispatch.
              </p>
            </div>
          </div>
        </section>

        <InfrastructureSection />
      </main>

      <Footer />
    </div>
  );
}
