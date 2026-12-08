"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ShoppingBag, Download, RefreshCw, Plus, Ship } from "lucide-react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders");
      const json = await res.json();
      if (json.success) setOrders(json.data || []);
    } catch (e) {
      console.warn("Failed to load orders:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, orderStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setOrders(orders.map((o) => (o.orderId === orderId ? { ...o, orderStatus } : o)));
      }
    } catch (e) {
      console.warn("Failed to update order status:", e);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Export Shipment Pipeline
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Containerized freight execution, B/L tracking, and logistics milestones.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchOrders}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <a
              href="/api/export/orders"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Shipments XLSX</span>
            </a>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Buyer & Port</th>
                  <th className="py-3 px-4">Rice Variety & Qty</th>
                  <th className="py-3 px-4">Order Value (USD)</th>
                  <th className="py-3 px-4">B/L & Vessel Details</th>
                  <th className="py-3 px-4">Milestone Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {orders.map((ord) => (
                  <tr key={ord.orderId} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {ord.orderId}
                      {ord.inquiryId && (
                        <div className="text-[10px] text-slate-400 font-normal">Ref: {ord.inquiryId}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{ord.companyName}</div>
                      <div className="text-[11px] text-slate-500">{ord.destinationPort}, {ord.country}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{ord.riceVariety}</div>
                      <div className="text-[11px] text-slate-500">{ord.quantityMetricTons} MT ({ord.incoterm})</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-emerald-800">${ord.totalValueUSD?.toLocaleString()}</div>
                      <div className="text-[11px] text-slate-500">${ord.pricePerTonUSD}/MT • {ord.paymentStatus}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-[11px] font-semibold text-slate-800">{ord.blNumber || "BL Pending"}</div>
                      <div className="text-[10px] text-slate-500">{ord.shippingLine} • ETA: {ord.eta || "TBD"}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleStatusChange(ord.orderId, e.target.value)}
                        className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-600"
                      >
                        <option value="Order Confirmed">Order Confirmed</option>
                        <option value="Processing & Milling">Processing & Milling</option>
                        <option value="Quality Inspection & Sortex">Quality Inspection & Sortex</option>
                        <option value="Packaging & Bagging">Packaging & Bagging</option>
                        <option value="Port Transport">Port Transport</option>
                        <option value="Customs Cleared">Customs Cleared</option>
                        <option value="Container Loaded">Container Loaded</option>
                        <option value="On Vessel">On Vessel</option>
                        <option value="Arrived Destination Port">Arrived Destination Port</option>
                        <option value="Delivered">Delivered</option>
                      </select>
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
