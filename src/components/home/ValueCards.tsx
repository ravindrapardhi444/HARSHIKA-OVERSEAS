import { COMPANY_DATA } from "@/lib/constants/company";
import {
  ShieldCheck,
  Cpu,
  Microscope,
  DollarSign,
  PackageCheck,
  Clock,
  FileCheck,
  HeartHandshake,
} from "lucide-react";

const icons = [
  ShieldCheck,
  Cpu,
  Microscope,
  DollarSign,
  PackageCheck,
  Clock,
  FileCheck,
  HeartHandshake,
];

export function ValueCards() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
            Why Partner With {COMPANY_DATA.brandName}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Engineered for International B2B Rice Buyers
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            From paddy procurement in rich agricultural belts to optical Sortex grading and container loading, our operational excellence ensures consistent quality for every export shipment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_DATA.whyChooseUs.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-emerald-800 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
