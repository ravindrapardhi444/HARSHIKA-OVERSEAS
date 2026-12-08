import { Wheat, Ship, Leaf } from "lucide-react";

export function TheHarshikaAdvantage() {
  const advantages = [
    {
      step: "01",
      icon: Wheat,
      title: "Artisanal Purity",
      description:
        "Every grain is procured directly from India's trusted agrarian heartlands, ensuring authentic natural aroma, extra-long slender length, and optimal moisture profiles that industrial bulk processing overlooks.",
    },
    {
      step: "02",
      icon: Ship,
      title: "Global Precision",
      description:
        "Our export logistics infrastructure connects Nagpur directly to major global seaports across the Middle East, Africa, Europe, and Asia with real-time container tracking, Phytosanitary certification, and fumigation.",
    },
    {
      step: "03",
      icon: Leaf,
      title: "Harvest Legacy",
      description:
        "Rooted in Central India's rich agricultural trade, Harshika Overseas bridges fertile farming traditions with international food safety standards, delivering verified 99% purity across every single consignment.",
    },
  ];

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 overflow-hidden bg-[#f7f3ec]">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
          Distinctive Export Caliber
        </span>
        <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#1d2e11] font-bold">
          The Harshika Advantage
        </h2>
        <div className="mt-4 w-20 h-1 bg-[#cda110] mx-auto rounded-full" />
        <p className="mt-4 text-[#48624a] text-sm md:text-base leading-relaxed">
          From farmgate procurement to multi-port ocean freight, our operations guarantee uncompromised quality, competitive commercial pricing, and transparent international trade.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {advantages.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="relative overflow-hidden p-8 text-left flex flex-col items-start justify-between shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl rounded-2xl border border-[#2c3f16] group"
              style={{
                background: "linear-gradient(145deg, #1d2e11 0%, #141e0c 100%)",
              }}
            >
              {/* Subtle gold metallic glow on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#cda110]/10 rounded-full blur-2xl group-hover:bg-[#cda110]/20 transition-all pointer-events-none" />

              <div>
                <div className="w-12 h-12 rounded-xl bg-[#2c3f16] border border-[#a67c1c]/40 flex items-center justify-center text-[#cda110] mb-6 shadow-inner group-hover:border-[#cda110] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                <p className="text-xs font-bold tracking-widest text-[#cda110] uppercase mb-1">
                  Pillar {item.step}
                </p>

                <h3 className="font-serif-display text-2xl text-[#fcf5e5] font-bold mb-3 group-hover:text-[#cda110] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#f7f3ec]/80 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#2c3f16] w-full flex items-center justify-between text-xs text-[#98b5a3]">
                <span>100% Export Grade</span>
                <span className="text-[#cda110] font-semibold">Verified Quality ✓</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
