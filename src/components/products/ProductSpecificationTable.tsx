import { ProductSpec } from "@/lib/constants/products";
import { CheckCircle2 } from "lucide-react";

export function ProductSpecificationTable({ specs }: { specs: ProductSpec }) {
  const rows = [
    { label: "Country of Origin", value: specs.origin },
    { label: "Average Grain Length", value: specs.grainLength, highlight: true },
    { label: "Moisture Content", value: specs.moisture },
    { label: "Broken Ratio", value: specs.broken, highlight: true },
    { label: "Purity", value: specs.purity },
    { label: "Foreign Matter", value: specs.foreignMatter },
    { label: "Damaged / Discolored", value: specs.damagedDiscolored },
    { label: "Chalky Grains", value: specs.chalkyGrains || "Nil / Standard" },
    { label: "Admixture", value: specs.admixture || "Nil" },
    { label: "Crop Year", value: specs.cropYear },
    { label: "Milling & Processing", value: specs.millingProcess },
    { label: "Aroma Profile", value: specs.aroma || "Natural Fresh Grain" },
    { label: "Color / Appearance", value: specs.color || "Export Grade Standard" },
    { label: "Cooking Characteristics", value: specs.cooking || "Non-sticky, high yield" },
    { label: "Texture Profile", value: specs.texture || "Firm & Slender" },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-base">Technical Export Specification Sheet</h3>
          <p className="text-xs text-slate-400">Guaranteed standard parameters prior to dispatch</p>
        </div>
        <span className="text-xs font-mono bg-emerald-800 text-emerald-100 px-2.5 py-1 rounded">
          100% Optical Sortex
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                <td className="py-3 px-6 font-semibold text-slate-700 w-1/3 border-r border-slate-100">
                  {row.label}
                </td>
                <td
                  className={`py-3 px-6 ${
                    row.highlight
                      ? "font-bold text-emerald-800 bg-emerald-50/30"
                      : "text-slate-900"
                  }`}
                >
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
