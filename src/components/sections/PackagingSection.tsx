import { COMPANY_DATA } from "@/lib/constants/company";
import { PackageCheck, Sparkles, CheckCircle2 } from "lucide-react";

export function PackagingSection() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Export Packaging Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Tailored Bagging & Private Label OEM
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            From 25kg / 50kg standard PP bags to high-definition BOPP retail packaging with buyer branding and multi-language labeling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMPANY_DATA.packagingOptions.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                <PackageCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">
                {pkg.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {pkg.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
