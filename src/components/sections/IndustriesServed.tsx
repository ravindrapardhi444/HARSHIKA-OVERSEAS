import { COMPANY_DATA } from "@/lib/constants/company";
import {
  Globe2,
  Ship,
  Store,
  Utensils,
  Factory,
  Landmark,
  Building,
} from "lucide-react";

const icons = [Globe2, Ship, Store, Store, Factory, Utensils, Landmark];

export function IndustriesServed() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Target Commercial Sectors
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Industries & Global Markets We Supply
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Supplying customized rice specifications to diverse international food distribution and processing sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMPANY_DATA.industriesServed.map((ind, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  {ind.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {ind.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
