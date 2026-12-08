import { COMPANY_DATA } from "@/lib/constants/company";
import { CheckCircle } from "lucide-react";

export function ProcessTimeline() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
            Standard Operating Procedure
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            10-Step Precision Processing & Export Flow
          </h2>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            Every metric ton of rice follows our standardized quality protocol before ocean container loading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {COMPANY_DATA.manufacturingSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 relative flex flex-col justify-between hover:border-emerald-500/80 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-black text-amber-400 font-mono">
                    {step.step}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50">
                    Step {idx + 1}
                  </span>
                </div>
                <h3 className="font-bold text-white text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-[11px] text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified Quality Check</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
