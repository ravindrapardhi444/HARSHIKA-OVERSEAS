import { COMPANY_DATA } from "@/lib/constants/company";
import { Sparkles, MapPin, CheckCircle2, Globe, ShieldCheck, Truck, Package, HeartHandshake } from "lucide-react";

export function UnderstandingRice() {
  const { basmati, nonBasmati } = COMPANY_DATA.understandingRice;

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 6 Quality Badges from Page 1 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-16">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Sparkles className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">100% Natural</div>
            <div className="text-[10px] text-slate-500">Pure & Nutritious</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">Ethically Sourced</div>
            <div className="text-[10px] text-slate-500">Direct Farmgate</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">Strict QC</div>
            <div className="text-[10px] text-slate-500">Lab Tested Batches</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Package className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">Hygienic Packaging</div>
            <div className="text-[10px] text-slate-500">25kg/50kg & OEM</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Truck className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">Timely Delivery</div>
            <div className="text-[10px] text-slate-500">Ocean Freight Ports</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5 hover:border-emerald-500 transition-colors">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <HeartHandshake className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-xs font-bold text-slate-900">Long-term Partners</div>
            <div className="text-[10px] text-slate-500">Trusted Global Trade</div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Agricultural Heritage
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Understanding Indian Rice
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            From the royal scented pearl of the Himalayan foothills to the high-yield staples of Central and Southern India.
          </p>
        </div>

        {/* 2 Educational Columns: Basmati vs Non-Basmati */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basmati Card */}
          <div className="bg-gradient-to-b from-emerald-950 to-slate-900 text-white rounded-2xl p-8 border border-emerald-900 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-600/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Scented Pearl</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{basmati.title}</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {basmati.description}
              </p>

              <div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Traditional Basmati Growing Belts of India:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {basmati.regions.map((reg, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-emerald-900/60 border border-emerald-700/50 text-[11px] font-medium text-emerald-200"
                    >
                      {reg}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Key Culinary Attributes:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {basmati.keyTraits.map((t, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-900/60 flex items-center justify-between text-xs text-emerald-300 font-semibold">
              <span>Primary Global Demand:</span>
              <span className="text-slate-200">{basmati.majorDestinations.join(", ")}</span>
            </div>
          </div>

          {/* Non-Basmati Card */}
          <div className="bg-gradient-to-b from-amber-950 to-slate-900 text-white rounded-2xl p-8 border border-amber-900 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/80 border border-amber-600/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>High-Volume Staples & Heritage Varieties</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{nonBasmati.title}</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {nonBasmati.description}
              </p>

              <div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Key Varieties Sourced & Processed:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {nonBasmati.varieties.map((v, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-amber-900/60 border border-amber-700/50 text-[11px] font-medium text-amber-200"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Market Superiority:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Cost-effective bulk FCL container shipments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Parboiled nutrient-locked grain strength</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Heritage aromatics (Chinnor & Kali Mooch)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Food processing & brewing 100% broken supply</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-amber-900/60 flex items-center justify-between text-xs text-amber-300 font-semibold">
              <span>Primary Global Demand:</span>
              <span className="text-slate-200">{nonBasmati.majorDestinations.join(", ")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
