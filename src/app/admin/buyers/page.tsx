"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Users, Download, RefreshCw, Mail, Phone, Globe } from "lucide-react";

export default function AdminBuyersPage() {
  const [buyers, setBuyers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBuyers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/buyers");
      const json = await res.json();
      if (json.success) setBuyers(json.data || []);
    } catch (e) {
      console.warn("Failed to load buyers:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuyers();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Buyer CRM Directory
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified global importers, food distributors, and wholesale partners.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchBuyers}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <a
              href="/api/export/buyers"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Buyers XLSX</span>
            </a>
          </div>
        </div>

        {/* Buyers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buyers.map((buyer) => (
            <div
              key={buyer.buyerId}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-emerald-500 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{buyer.buyerId}</span>
                  <h3 className="font-bold text-slate-900 text-base">{buyer.fullName}</h3>
                  <div className="text-xs text-slate-600 font-medium">{buyer.companyName}</div>
                </div>
                <StatusBadge status={buyer.status} />
              </div>

              <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{buyer.country} • {buyer.destinationPort}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <a href={`mailto:${buyer.email}`} className="text-emerald-700 hover:underline">{buyer.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{buyer.phone}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-500 pt-1 border-t border-slate-100">
                <span>Inquiries: <strong>{buyer.totalInquiries}</strong></span>
                <span>Orders: <strong>{buyer.totalOrders}</strong></span>
                <span>Volume: <strong>{buyer.totalVolumeMetricTons} MT</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
