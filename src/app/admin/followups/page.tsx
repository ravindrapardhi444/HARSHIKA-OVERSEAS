"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { CalendarClock, CheckCircle, Clock, Plus, RefreshCw, MessageSquare } from "lucide-react";

export default function AdminFollowUpsPage() {
  const [followups, setFollowups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFollowUps = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/followups");
      const json = await res.json();
      if (json.success) setFollowups(json.data || []);
    } catch (e) {
      console.warn("Failed to load follow-ups:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFollowUps();
  }, []);

  const toggleComplete = async (followUpId: string, current: boolean) => {
    try {
      const res = await fetch("/api/followups", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followUpId, isCompleted: !current }),
      });
      const json = await res.json();
      if (json.success) {
        setFollowups(
          followups.map((f) => (f.followUpId === followUpId ? { ...f, isCompleted: !current } : f))
        );
      }
    } catch (e) {
      console.warn("Error updating follow-up:", e);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Trade Follow-ups & Reminders
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Scheduled buyer follow-ups, sample dispatch alerts, and contract discussions.
            </p>
          </div>
          <button
            onClick={fetchFollowUps}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Followups List */}
        <div className="space-y-4">
          {followups.map((fol) => (
            <div
              key={fol.followUpId}
              className={`p-5 rounded-xl border transition-all ${
                fol.isCompleted
                  ? "bg-slate-50 border-slate-200 opacity-60"
                  : "bg-white border-slate-200 shadow-sm hover:border-emerald-500"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-500">{fol.followUpId}</span>
                    <span className="text-xs font-semibold text-slate-900">{fol.buyerName} ({fol.companyName})</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                      {fol.reminderType}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{fol.subject}</h3>
                  {fol.notes && <p className="text-xs text-slate-600">{fol.notes}</p>}
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>{fol.scheduledDate}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleComplete(fol.followUpId, fol.isCompleted)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      fol.isCompleted
                        ? "bg-slate-200 text-slate-700 hover:bg-slate-300"
                        : "bg-emerald-800 text-white hover:bg-emerald-700"
                    }`}
                  >
                    {fol.isCompleted ? "Mark Pending" : "Mark Completed"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
