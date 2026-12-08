import { AdminLayout } from "@/components/admin/AdminLayout";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import Link from "next/link";
import { Package, ExternalLink, Sparkles } from "lucide-react";

export default function AdminProductsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Export Rice Varieties Catalog ({PRODUCTS_DATA.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Technical grain parameters, HSN codes, and milling specifications.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Variety Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">HSN Code</th>
                  <th className="py-3 px-4">Grain Length</th>
                  <th className="py-3 px-4">Moisture</th>
                  <th className="py-3 px-4">Broken</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {PRODUCTS_DATA.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {p.name}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                          p.category === "basmati"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {p.categoryDisplayName}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold">{p.hsnCode}</td>
                    <td className="py-3.5 px-4 font-medium">{p.specs.grainLength}</td>
                    <td className="py-3.5 px-4">{p.specs.moisture}</td>
                    <td className="py-3.5 px-4 font-semibold">{p.specs.broken}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/products/${p.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-emerald-800 hover:underline font-bold"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
