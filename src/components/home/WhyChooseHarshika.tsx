import {
  Award,
  Sprout,
  Globe,
  PackageCheck,
  FileCheck2,
  TrendingDown,
} from "lucide-react";

export function WhyChooseHarshika() {
  const cards = [
    {
      icon: Award,
      title: "Uncompromised Quality",
      description:
        "Achieving 99% purity and optimal moisture standards (max 12%), ensuring every grain elongates uniformly and meets strict international food safety standards.",
    },
    {
      icon: Sprout,
      title: "Direct-to-Source Heritage",
      description:
        "Rooted in agrarian expertise through long-standing partnerships with verified farming families and certified milling clusters across Central and Northern India.",
    },
    {
      icon: Globe,
      title: "Global Logistics Excellence",
      description:
        "Supplying buyers across 45+ countries with streamlined containerized ocean freight (FCL/LCL), multi-port tracking, and dependable on-schedule vessel loading.",
    },
    {
      icon: PackageCheck,
      title: "Tailored Export Packaging",
      description:
        "Flexible packaging in 25kg, 50kg, and bulk container formats using high-tensile food-grade PP, BOPP, and breathable non-woven bags with custom OEM branding.",
    },
    {
      icon: FileCheck2,
      title: "Complete Export Documentation",
      description:
        "Flawless documentation support including Commercial Invoice, Packing List, Certificate of Origin, Phytosanitary Inspection, and Fumigation Certification.",
    },
    {
      icon: TrendingDown,
      title: "Competitive CIF & FOB Rates",
      description:
        "Direct procurement and centralized milling eliminate unnecessary intermediaries, ensuring best commercial export prices for global import partners.",
    },
  ];

  return (
    <section className="relative bg-[#111111] px-6 py-24 md:px-10 overflow-hidden text-white border-y border-[#2c3f16]/40">
      {/* Background radial gradient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#2c3f16]/20 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-[#cda110] block mb-2">
          Global Merchant Standards
        </span>
        <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#fcf5e5]">
          Why Choose Harshika Overseas?
        </h2>
        <div className="mt-4 w-24 h-1 bg-[#cda110] mx-auto rounded-full" />
        <p className="mt-4 text-[#98b5a3] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Trusted by international importers, distributors, supermarket chains, and food manufacturers for consistency, integrity, and operational execution.
        </p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 text-[#f7f3ec] md:grid-cols-2 lg:grid-cols-3">
        {cards.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-[#2c3f16]/70 p-8 flex flex-col items-center text-center bg-[#19240c]/90 backdrop-blur-sm shadow-xl hover:shadow-[0_12px_36px_rgba(45,72,31,0.25)] hover:border-[#cda110]/50 transition-all duration-300 h-full group"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-[#2c3f16]/60 group-hover:bg-[#2c3f16]/40 group-hover:border-[#cda110] transition-all duration-300">
                <Icon className="h-7 w-7 text-[#cda110] group-hover:scale-110 transition-transform duration-300" />
              </div>

              <h3 className="font-serif-display text-2xl font-bold mb-3 text-[#fcf5e5] group-hover:text-[#cda110] transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-[#98b5a3] text-sm leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
