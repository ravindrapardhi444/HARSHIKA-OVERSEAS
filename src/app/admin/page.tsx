"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AnalyticsSummaryCards } from "@/components/admin/AnalyticsCharts";
import { StatusBadge } from "@/components/admin/StatusBadge";
import Link from "next/link";
import {
  Inbox,
  ShoppingBag,
  Download,
  CalendarClock,
  ArrowRight,
  RefreshCw,
  Plus,
  Ship,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  Mail,
  Phone,
  Filter,
  Check,
  Building,
  TrendingUp,
  Globe,
  Sliders,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_DATA } from "@/lib/constants/company";

export default function AdminDashboardPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [buyers, setBuyers] = useState<any[]>([]);
  const [followups, setFollowups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [inqRes, ordRes, buyRes, folRes] = await Promise.all([
        fetch("/api/inquiries").then((r) => r.json()),
        fetch("/api/orders").then((r) => r.json()),
        fetch("/api/buyers").then((r) => r.json()),
        fetch("/api/followups").then((r) => r.json()),
      ]);

      if (inqRes.success) setInquiries(inqRes.data || []);
      if (ordRes.success) setOrders(ordRes.data || []);
      if (buyRes.success) setBuyers(buyRes.data || []);
      if (folRes.success) setFollowups(folRes.data || []);
    } catch (e) {
      console.warn("Failed to load dashboard data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInquiryStatusChange = async (inquiryId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setInquiries((prev) =>
          prev.map((i) => (i.inquiryId === inquiryId ? { ...i, status: newStatus } : i))
        );
      }
    } catch (e) {
      console.warn("Status update error:", e);
    }
  };

  const toggleFollowup = async (followUpId: string, current: boolean) => {
    try {
      const res = await fetch("/api/followups", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followUpId, isCompleted: !current }),
      });
      const json = await res.json();
      if (json.success) {
        setFollowups((prev) =>
          prev.map((f) => (f.followUpId === followUpId ? { ...f, isCompleted: !current } : f))
        );
      }
    } catch (e) {
      console.warn("Follow-up toggle error:", e);
    }
  };

  const totalVolumeMT = orders.reduce((sum, o) => sum + (Number(o.quantityMetricTons) || 0), 0);
  const totalRevenueUSD = orders.reduce((sum, o) => sum + (Number(o.totalValueUSD) || 0), 0);
  const pendingQuotes = inquiries.filter((i) => i.status === "New" || i.status === "Under Review").length;

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Top Header & Actions Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#fcf5e5] p-6 sm:p-8 rounded-2xl border border-[#e2dbc9] shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c]">
                Live Export Operations Center
              </span>
            </div>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1d2e11] tracking-tight mt-1">
              Harshika Overseas Executive Portal
            </h1>
            <p className="text-xs sm:text-sm text-[#48624a] mt-1">
              Nagpur Dry Port & Maritime Gateway • Mr. Ravindra Brijlal Pardhi (CEO & Director)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={fetchData}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1d2e11]/5 hover:bg-[#1d2e11]/10 text-[#1d2e11] text-xs font-bold transition-colors border border-[#e2dbc9]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            <a
              href="/api/export/inquiries"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1d2e11] hover:bg-[#2c3f16] text-[#fcf5e5] text-xs font-semibold transition-all shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-[#cda110]" />
              <span>Export Inquiries</span>
            </a>

            <a
              href="/api/export/orders"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#2c3f16] hover:bg-[#1d2e11] text-[#fcf5e5] text-xs font-semibold transition-all shadow-sm"
            >
              <Ship className="w-3.5 h-3.5 text-[#cda110]" />
              <span>Export Shipments</span>
            </a>

            <Link
              href="/request-quote"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] text-xs font-bold transition-all shadow-md"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New RFQ Reference</span>
            </Link>
          </div>
        </div>

        {/* Metric Cards Summary */}
        <AnalyticsSummaryCards
          inquiriesCount={inquiries.length}
          ordersCount={orders.length}
          buyersCount={buyers.length}
          totalVolumeMT={totalVolumeMT}
          totalRevenueUSD={totalRevenueUSD}
        />

        {/* Conversion & Operational Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#fcf5e5] p-5 rounded-2xl border border-[#e2dbc9] shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1d2e11]">
              <span>RFQ Commercial Response Rate</span>
              <span className="font-mono text-[#a67c1c]">
                {inquiries.length ? Math.round(((inquiries.length - pendingQuotes) / inquiries.length) * 100) : 100}%
              </span>
            </div>
            <div className="w-full bg-[#e2dbc9]/60 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#1d2e11] h-2 rounded-full"
                style={{
                  width: `${inquiries.length ? Math.round(((inquiries.length - pendingQuotes) / inquiries.length) * 100) : 100}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-[#48624a]">
              {pendingQuotes} inquiries awaiting rate confirmation.
            </p>
          </div>

          <div className="bg-[#fcf5e5] p-5 rounded-2xl border border-[#e2dbc9] shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1d2e11]">
              <span>Active Destination Corridors</span>
              <span className="font-mono text-[#a67c1c]">{new Set(inquiries.map((i) => i.country)).size} Countries</span>
            </div>
            <div className="w-full bg-[#e2dbc9]/60 rounded-full h-2 overflow-hidden">
              <div className="bg-[#2c3f16] h-2 rounded-full w-4/5" />
            </div>
            <p className="text-[11px] text-[#48624a]">
              Middle East, West Africa, Europe & Central Asia.
            </p>
          </div>

          <div className="bg-[#fcf5e5] p-5 rounded-2xl border border-[#e2dbc9] shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1d2e11]">
              <span>Pending Trade Follow-ups</span>
              <span className="font-mono text-[#a67c1c]">{followups.filter((f) => !f.isCompleted).length} Tasks</span>
            </div>
            <div className="w-full bg-[#e2dbc9]/60 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#cda110] h-2 rounded-full"
                style={{
                  width: `${followups.length ? Math.round((followups.filter((f) => f.isCompleted).length / followups.length) * 100) : 100}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-[#48624a]">
              {followups.filter((f) => f.isCompleted).length} tasks completed out of {followups.length}.
            </p>
          </div>
        </div>

        {/* Dual Column: Live Inquiries Desk & Shipments + CRM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Inquiries Stream (8 cols) */}
          <div className="lg:col-span-8 bg-[#fcf5e5] rounded-2xl border border-[#e2dbc9] shadow-sm p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2dbc9] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#1d2e11] text-[#cda110] flex items-center justify-center">
                  <Inbox className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif-display font-bold text-[#1d2e11] text-base">
                    Quotation Requests & Lead Desk
                  </h3>
                  <p className="text-xs text-[#48624a]">Instant workflow status updates & buyer requirements</p>
                </div>
              </div>
              <Link
                href="/admin/inquiries"
                className="text-xs font-bold text-[#1d2e11] hover:text-[#b07a16] flex items-center gap-1 bg-[#e2dbc9]/60 px-3.5 py-1.5 rounded-full"
              >
                <span>Full CRM View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1d2e11] text-[#fcf5e5] font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Ref ID / Buyer</th>
                    <th className="p-3">Product Required</th>
                    <th className="p-3">Volume & Port</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dbc9] text-[#2c3f16]">
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-[#48624a]">
                        No active inquiries found. New RFQs will populate automatically.
                      </td>
                    </tr>
                  ) : (
                    inquiries.slice(0, 7).map((inq) => (
                      <tr key={inq.inquiryId} className="hover:bg-[#f7f3ec] transition-colors">
                        <td className="p-3">
                          <span className="font-mono font-bold text-[#1d2e11] block">
                            {inq.inquiryId}
                          </span>
                          <span className="text-[#48624a] font-medium block">
                            {inq.buyerName} ({inq.companyName || inq.country})
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-[#1d2e11] block">
                            {inq.productName}
                          </span>
                          <span className="text-[11px] text-[#48624a]">
                            {inq.packagingType}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="font-semibold text-[#1d2e11] block">
                            {inq.quantityMT} MT ({inq.incoTerms || "CIF"})
                          </span>
                          <span className="text-[11px] text-[#a67c1c]">
                            {inq.destinationPort || inq.country}
                          </span>
                        </td>
                        <td className="p-3">
                          <select
                            value={inq.status}
                            onChange={(e) => handleInquiryStatusChange(inq.inquiryId, e.target.value)}
                            className="bg-white border border-[#e2dbc9] rounded-lg px-2 py-1 text-xs font-semibold text-[#1d2e11] focus:outline-none focus:border-[#cda110]"
                          >
                            <option value="New">New</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={`https://wa.me/${inq.phone ? inq.phone.replace(/[^0-9]/g, "") : ""}?text=${encodeURIComponent(`Hello ${inq.buyerName}, Greetings from Mr. Ravindra Pardhi at Harshika Overseas regarding inquiry ref ${inq.inquiryId}.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                              title="Chat on WhatsApp"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <Link
                              href={`/admin/inquiries/${inq.inquiryId}`}
                              className="p-1.5 rounded-lg bg-[#1d2e11] text-[#cda110] hover:bg-[#2c3f16] transition-colors"
                              title="View RFQ Specs"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Follow-ups & Statutory Quick Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Trade Follow-ups Panel */}
            <div className="bg-[#fcf5e5] rounded-2xl border border-[#e2dbc9] shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#e2dbc9] pb-3">
                <div className="flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-[#a67c1c]" />
                  <h3 className="font-serif-display font-bold text-sm text-[#1d2e11]">
                    Export Action Items
                  </h3>
                </div>
                <Link
                  href="/admin/followups"
                  className="text-xs font-bold text-[#a67c1c] hover:underline"
                >
                  Manage
                </Link>
              </div>

              <div className="space-y-2.5">
                {followups.slice(0, 4).map((f) => (
                  <div
                    key={f.followUpId}
                    onClick={() => toggleFollowup(f.followUpId, f.isCompleted)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                      f.isCompleted
                        ? "bg-[#e2dbc9]/30 border-[#e2dbc9] text-[#98b5a3] line-through"
                        : "bg-white border-[#e2dbc9] text-[#1d2e11] hover:border-[#a67c1c]"
                    }`}
                  >
                    <div className="mt-0.5">
                      <input
                        type="checkbox"
                        checked={f.isCompleted}
                        readOnly
                        className="rounded border-[#e2dbc9] text-[#1d2e11] focus:ring-0 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{f.notes}</div>
                      <div className="text-[10px] text-[#48624a] mt-0.5">
                        Due: {new Date(f.scheduledDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Export Documents & Port Dispatch Card */}
            <div className="bg-[#1d2e11] text-[#fcf5e5] rounded-2xl border border-[#2c3f16] shadow-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#cda110]">
                <Ship className="w-5 h-5 text-[#cda110]" />
                <h3 className="font-serif-display font-bold text-base text-[#fcf5e5]">
                  Nagpur Logistics Gateway
                </h3>
              </div>
              <p className="text-xs text-[#98b5a3] leading-relaxed">
                Direct inland container depot (ICD) rail connectivity to JNPT Mumbai and Mundra Port for containerized FCL rice export.
              </p>

              <div className="pt-2 border-t border-[#2c3f16] space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#d8d2c4]">
                  <span>Lead Port Gateway</span>
                  <span className="font-bold text-[#cda110]">JNPT (Nhava Sheva)</span>
                </div>
                <div className="flex justify-between items-center text-[#d8d2c4]">
                  <span>Phytosanitary Authority</span>
                  <span className="font-bold text-[#cda110]">Govt. Certified</span>
                </div>
                <div className="flex justify-between items-center text-[#d8d2c4]">
                  <span>Udyam Reg.</span>
                  <span className="font-mono text-[#cda110] font-bold">{COMPANY_DATA.registrations.udyam}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
