import { Package, ShieldCheck, Factory, Layers, Sparkles } from "lucide-react";

export function TrustCapabilityStrip() {
  const capabilities = [
    {
      icon: Sparkles,
      title: "Basmati & Non-Basmati Rice",
      desc: "Full export spectrum",
    },
    {
      icon: Package,
      title: "Export Packaging",
      desc: "25kg, 50kg, BOPP & Jute",
    },
    {
      icon: Factory,
      title: "Quality-Focused Processing",
      desc: "Optical Sortex cleaned",
    },
    {
      icon: Layers,
      title: "Bulk Supply",
      desc: "Containerized FCL shipments",
    },
    {
      icon: ShieldCheck,
      title: "Private Label Solutions",
      desc: "Custom OEM buyer branding",
    },
  ];

  return (
    <section className="relative z-30 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#fcfbf9] rounded-2xl shadow-xl border border-[#e2dbc9] p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {capabilities.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-[#f3ede1]/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-[#141e0c] leading-tight truncate">
                  {item.title}
                </h4>
                <p className="text-[11px] text-[#6c7d62] truncate mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
