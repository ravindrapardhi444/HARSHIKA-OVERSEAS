import { COMPANY_DATA } from "@/lib/constants/company";
import { Cpu, Warehouse, Microscope, CheckCircle2 } from "lucide-react";

export function InfrastructureSection() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Milling Infrastructure
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            High-Capacity Processing & Quality Labs
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Equipped with modern cleaning, optical sorting, destoning, and moisture-controlled warehousing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Facility 1 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Processing Facility</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              {COMPANY_DATA.infrastructure.processingFacility.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Facility 2 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6">
              <Warehouse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Warehousing & Storage</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              {COMPANY_DATA.infrastructure.warehousing.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Facility 3 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-6">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Quality & Testing Lab</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              {COMPANY_DATA.infrastructure.laboratory.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
