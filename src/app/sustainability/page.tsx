import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Sustainability & Ethical Sourcing | ${COMPANY_DATA.brandName}`,
  description:
    "Discover our commitment to sustainable agriculture, direct farmer grower partnerships, transparent procurement, and eco-friendly rice packaging.",
};

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Sustainability & Sourcing" }]} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                Responsible Agriculture
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Sustainability & Ethical Sourcing
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Building enduring partnerships with regional farming communities while upholding environmentally conscious processing and packaging standards.
              </p>
            </div>
          </div>
        </section>

        <SustainabilitySection />
      </main>

      <Footer />
    </div>
  );
}
