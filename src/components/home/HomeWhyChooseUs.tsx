import {
  CheckCircle,
  PackageCheck,
  Wheat,
  Ship,
  FileCheck2,
  Users2,
} from "lucide-react";

export function HomeWhyChooseUs() {
  const points = [
    {
      icon: CheckCircle,
      title: "Quality-Focused Sourcing",
      desc: "Direct procurement from trusted growers and mills across key agricultural regions with strict moisture and broken-grain controls.",
    },
    {
      icon: PackageCheck,
      title: "Flexible Packaging",
      desc: "Standard 25kg and 50kg PP, BOPP, and breathable jute bags, along with tailored private label OEM solutions.",
    },
    {
      icon: Wheat,
      title: "Basmati & Non-Basmati Range",
      desc: "Comprehensive selection covering premium aromatic Basmati (1121 & 1509) and high-demand commercial Non-Basmati grains (IR64, Sona Masoori, Swarna).",
    },
    {
      icon: Ship,
      title: "Bulk & Export Supply",
      desc: "Reliable containerized ocean freight capacity with consistent batch-to-batch grading and strict export standard adherence.",
    },
    {
      icon: Users2,
      title: "Buyer-Specific Requirements",
      desc: "Custom grain specifications, tailored packaging sizes, bilingual printing, and flexible container stuffing configurations.",
    },
    {
      icon: FileCheck2,
      title: "International Trade Support",
      desc: "Assistance with essential export documentation including Phytosanitary Certificates, Fumigation, Certificate of Origin, and Bill of Lading.",
    },
  ];

  return (
    <section className="py-20 bg-[#fbf9f5] border-b border-[#e2dbc9]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block">
            Reliability & Commercial Commitment
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141e0c] tracking-tight">
            Why Choose Harshika Overseas
          </h2>
          <div className="w-20 h-1 bg-[#cda110] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-[#48624a] leading-relaxed max-w-2xl mx-auto">
            We prioritize transparent commercial communication, dependable product quality, and disciplined fulfillment for international food importers and distributors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e2dbc9] hover:border-[#cda110] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-lg font-bold text-[#141e0c] mb-2 leading-snug">
                  {pt.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#48624a] leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
