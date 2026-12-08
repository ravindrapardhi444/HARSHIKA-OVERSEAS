import { COMPANY_DATA } from "@/lib/constants/company";
import { Leaf, Users, CheckCircle2 } from "lucide-react";

export function SustainabilitySection() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Responsible Agricultural Trade
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Sustainability & Direct Farmer Partnerships
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            {COMPANY_DATA.sustainability.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-emerald-50/50 rounded-2xl p-8 border border-emerald-100">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Direct Farmer Partnerships</h3>
            <ul className="space-y-3 text-sm text-slate-700">
              {COMPANY_DATA.sustainability.farmerPartnerships.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/50 rounded-2xl p-8 border border-amber-100">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Eco-Conscious Packaging & Milling</h3>
            <ul className="space-y-3 text-sm text-slate-700">
              {COMPANY_DATA.sustainability.ecoFriendlyPackaging.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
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
