import Link from "next/link";
import { Globe, Ship, Anchor, CheckCircle2, ArrowRight } from "lucide-react";

export function GlobalFootprint() {
  const stats = [
    { value: "45+", label: "Destination Countries", sub: "Active Global Markets" },
    { value: "120,000+", label: "Metric Tons", sub: "Annual Sourcing Capacity" },
    { value: "500+", label: "Farming Partners", sub: "Ethical Procurement" },
    { value: "100%", label: "Lab Traceability", sub: "Sortex & SGS Compliant" },
  ];

  const regions = [
    {
      region: "Middle East & GCC",
      ports: ["Jebel Ali (UAE)", "Dammam & Jeddah (Saudi Arabia)", "Umm Qasr (Iraq)", "Bandar Abbas (Iran)", "Hodeidah (Yemen)"],
    },
    {
      region: "West & East Africa",
      ports: ["Cotonou (Benin)", "Lomé (Togo)", "Abidjan (Côte d'Ivoire)", "Conakry (Guinea)", "Mombasa (Kenya)"],
    },
    {
      region: "Europe & UK",
      ports: ["Rotterdam (Netherlands)", "Felixstowe (UK)", "Antwerp (Belgium)", "Hamburg (Germany)"],
    },
    {
      region: "Southeast Asia",
      ports: ["Port Klang (Malaysia)", "Singapore", "Chittagong (Bangladesh)", "Jakarta (Indonesia)"],
    },
  ];

  return (
    <section className="relative bg-[#1d2e11] px-6 py-24 md:px-10 overflow-hidden text-white border-y border-[#344622]">
      {/* Background World Graphic effect */}
      <div
        className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1920')",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Column: Heading and Story */}
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cda110] block">
              International Trade Corridors
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#fcf5e5] leading-tight">
              Exporting Excellence Globally
            </h2>
            <div className="w-20 h-1 bg-[#cda110] rounded-full" />
            <p className="text-base sm:text-lg text-[#98b5a3] leading-relaxed font-light">
              From Nagpur, the geographical logistics hub of India, Harshika Overseas coordinates swift container movement through major port gateways including JNPT (Nhava Sheva) and Mundra to verified importers worldwide.
            </p>

            {/* Region Port Tags */}
            <div className="space-y-4 pt-4">
              {regions.map((reg, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#141e0c]/80 border border-[#2c3f16] backdrop-blur-sm">
                  <div className="flex items-center gap-2 font-serif-display text-sm font-bold text-[#cda110] mb-2">
                    <Anchor className="w-4 h-4 text-[#cda110]" />
                    <span>{reg.region}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {reg.ports.map((port, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-2.5 py-1 rounded-md bg-[#1d2e11] text-[#d8d2c4] text-xs border border-[#344622]"
                      >
                        {port}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/export-services"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#cda110] hover:text-[#fcf5e5] transition-colors"
              >
                <span>Explore Full Ocean & Air Freight Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Stat Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#141e0c]/90 border border-[#2c3f16] shadow-xl hover:border-[#cda110]/50 transition-all duration-300 text-center flex flex-col justify-center items-center"
              >
                <div className="font-serif-display text-4xl sm:text-5xl font-bold text-[#cda110] mb-2">
                  {st.value}
                </div>
                <div className="font-semibold text-base text-[#fcf5e5] mb-1">
                  {st.label}
                </div>
                <div className="text-xs text-[#98b5a3]">
                  {st.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
