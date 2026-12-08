import Link from "next/link";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  ShieldCheck,
  Award,
  TrendingUp,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white pt-20 pb-28 border-b border-emerald-900/50">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-emerald-500/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Direct Indian Rice Sourcing & Global Export</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
              Sourced with Care, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-emerald-400">
                Delivered with Trust.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              <strong>{COMPANY_DATA.brandName}</strong> supplies export-grade Basmati and Non-Basmati rice direct from India’s premier farming regions. Engineered with optical Sortex milling, stringent lab testing, and end-to-end containerized shipping to global destination ports.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Sortex Cleaned</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>FOB / CIF / CFR Rates</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>25kg / 50kg & OEM Bags</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Export SGS / Phytosanitary</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>16 Rice Varieties</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>MSME Registered Firm</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
              <Link
                href="/request-quote"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-base shadow-xl hover:shadow-emerald-900/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Request Price Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-base border border-slate-700 transition-colors"
              >
                <span>Explore 16 Varieties</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Column: Credentials Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div>
                  <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    Verified Export Firm
                  </div>
                  <div className="text-lg font-bold text-white">
                    {COMPANY_DATA.brandName}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-900/80 border border-emerald-500/40 flex items-center justify-center text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Registration & Legal Attributes */}
              <div className="space-y-4 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Legal Name:</span>
                  <span className="font-semibold text-slate-200 text-right">{COMPANY_DATA.legalName}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Firm Constitution:</span>
                  <span className="font-semibold text-slate-200">{COMPANY_DATA.businessType}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Leadership:</span>
                  <span className="font-semibold text-slate-200">{COMPANY_DATA.leadership.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">MSME Udyam:</span>
                  <span className="font-mono font-semibold text-emerald-400">{COMPANY_DATA.registrations.udyam}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Origin / Dispatch:</span>
                  <span className="font-semibold text-slate-200">Nagpur, Maharashtra, India</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Export IncoTerms:</span>
                  <span className="font-semibold text-amber-300">CIF / FOB / CFR / EXW</span>
                </div>
              </div>

              {/* Quick Stat Blocks */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-800">
                <div className="bg-slate-800/50 rounded-lg p-3 text-center border border-slate-700/50">
                  <div className="text-xl font-bold text-amber-400">9 Varieties</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Basmati Sella & Steam</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3 text-center border border-slate-700/50">
                  <div className="text-xl font-bold text-emerald-400">7 Varieties</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Non-Basmati & Heritage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
