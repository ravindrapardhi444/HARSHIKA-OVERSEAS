"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  Inbox,
  Download,
  Search,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  Edit2,
  Check,
  X,
} from "lucide-react";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries");
      const json = await res.json();
      if (json.success) setInquiries(json.data || []);
    } catch (e) {
      console.warn("Failed to load inquiries:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (inquiryId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setInquiries(
          inquiries.map((i) => (i.inquiryId === inquiryId ? { ...i, status: newStatus } : i))
        );
        if (selectedInquiry?.inquiryId === inquiryId) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus });
        }
      }
    } catch (e) {
      console.warn("Status update error:", e);
    }
  };

  const filtered = inquiries.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesSearch =
      item.inquiryId.toLowerCase().includes(search.toLowerCase()) ||
      item.fullName.toLowerCase().includes(search.toLowerCase()) ||
      item.companyName.toLowerCase().includes(search.toLowerCase()) ||
      item.country.toLowerCase().includes(search.toLowerCase()) ||
      item.riceVariety.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Quotation Inquiries & Leads
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Total received RFQs: {inquiries.length} | Track sequence references & dispatch proformas.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchInquiries}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <a
              href="/api/export/inquiries"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Excel</span>
            </a>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, Buyer, Company, Country, or Rice..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600"
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="Under Review">Under Review</option>
              <option value="Quote Sent">Quote Sent</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table & Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inquiries Table (7 or 12 cols) */}
          <div className={`${selectedInquiry ? "lg:col-span-7" : "lg:col-span-12"} bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Ref ID</th>
                    <th className="py-3 px-4">Buyer & Company</th>
                    <th className="py-3 px-4">Product & Volume</th>
                    <th className="py-3 px-4">Destination</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filtered.map((inq) => (
                    <tr
                      key={inq.inquiryId}
                      className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                        selectedInquiry?.inquiryId === inq.inquiryId ? "bg-emerald-50/50" : ""
                      }`}
                      onClick={() => setSelectedInquiry(inq)}
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-800">
                        {inq.inquiryId}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{inq.fullName}</div>
                        <div className="text-[11px] text-slate-500">{inq.companyName}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800">{inq.riceVariety}</div>
                        <div className="text-[11px] text-slate-500">{inq.quantityMetricTons} MT ({inq.incoterm})</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800">{inq.country}</div>
                        <div className="text-[11px] text-slate-500">{inq.destinationPort}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusBadge status={inq.status} />
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedInquiry(inq);
                          }}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-emerald-100 hover:text-emerald-800 text-slate-700 text-xs font-semibold"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Inquiry Detail Drawer (5 cols) */}
          {selectedInquiry && (
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-lg p-6 space-y-5 sticky top-24">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Inquiry Dossier</span>
                  <h3 className="font-mono text-lg font-black text-emerald-800">{selectedInquiry.inquiryId}</h3>
                </div>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="p-1 rounded-md text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Update Inquiry Workflow Status:
                </label>
                <select
                  value={selectedInquiry.status}
                  onChange={(e) => handleStatusChange(selectedInquiry.inquiryId, e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-600"
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Quote Sent">Quote Sent</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Inquiry Details List */}
              <div className="space-y-3 text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <span className="text-slate-500 font-medium">Buyer / Contact:</span>
                  <div className="font-bold text-slate-900 text-sm">{selectedInquiry.fullName}</div>
                  <div className="text-slate-600">{selectedInquiry.companyName} ({selectedInquiry.businessType})</div>
                </div>

                <div className="flex gap-4 pt-1">
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{selectedInquiry.email}</span>
                  </a>
                  <a
                    href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{selectedInquiry.phone}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Rice Variety:</span>
                    <span className="font-bold text-slate-900">{selectedInquiry.riceVariety}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Volume:</span>
                    <span className="font-bold text-slate-900">{selectedInquiry.quantityMetricTons} Metric Tons</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Incoterm & Port:</span>
                    <span className="font-semibold">{selectedInquiry.incoterm} - {selectedInquiry.destinationPort}, {selectedInquiry.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Packaging:</span>
                    <span className="font-semibold">{selectedInquiry.packagingType}</span>
                  </div>
                  {selectedInquiry.targetPricePerTonUSD && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Target Price:</span>
                      <span className="font-bold text-emerald-700">${selectedInquiry.targetPricePerTonUSD}/MT</span>
                    </div>
                  )}
                  {selectedInquiry.paymentTermPreference && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment Term:</span>
                      <span className="font-semibold">{selectedInquiry.paymentTermPreference}</span>
                    </div>
                  )}
                </div>

                {selectedInquiry.specialInstructions && (
                  <div className="pt-2 border-t border-slate-200">
                    <span className="text-slate-500 font-semibold">Special Instructions:</span>
                    <p className="mt-1 text-slate-800 italic bg-white p-2.5 rounded border border-slate-200">
                      &quot;{selectedInquiry.specialInstructions}&quot;
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
