"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COMPANY_DATA } from "@/lib/constants/company";
import { Lock, Mail, ShieldCheck, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@harshikaoverseas.com");
  const [password, setPassword] = useState("AdminSecurePassword2026!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Authentication failed. Please verify credentials.");
      }

      localStorage.setItem("harshika_admin_token", data.token);
      localStorage.setItem("xyz_admin_token", data.token);
      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "Failed to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#141e0c] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#cda110]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#98b5a3] hover:text-[#cda110] transition-colors mb-6">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Public Website</span>
        </Link>

        {/* Brand Crest */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-[#1d2e11] border-2 border-[#cda110] flex items-center justify-center text-[#cda110] font-serif-display font-bold text-2xl shadow-2xl">
            HO
          </div>
        </div>

        <h2 className="mt-4 text-center font-serif-display text-3xl font-bold text-[#fcf5e5] tracking-tight">
          {COMPANY_DATA.brandName.toUpperCase()}
        </h2>
        <p className="mt-1 text-center text-xs font-semibold text-[#cda110] tracking-widest uppercase">
          Executive Export Portal & Trade CRM
        </p>
        <p className="text-[11px] text-[#98b5a3] mt-1">
          Authorized Management Desk • Mr. Ravindra Brijlal Pardhi
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-[#1d2e11]/90 border border-[#2c3f16] py-8 px-6 shadow-2xl rounded-2xl sm:px-10 space-y-6 backdrop-blur-md">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-800 text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-[#d8d2c4] mb-1.5 uppercase tracking-wider">
                Executive Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#a67c1c] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@harshikaoverseas.com"
                  className="w-full pl-10 pr-3.5 py-3 bg-[#141e0c] border border-[#344622] rounded-xl text-sm text-[#fcf5e5] focus:outline-none focus:border-[#cda110] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#d8d2c4] mb-1.5 uppercase tracking-wider">
                Master Security Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#a67c1c] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-3 bg-[#141e0c] border border-[#344622] rounded-xl text-sm text-[#fcf5e5] focus:outline-none focus:border-[#cda110] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm shadow-xl hover:shadow-[0_10px_25px_rgba(205,161,16,0.3)] transition-all active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating Session...</span>
                </>
              ) : (
                <span>Access Management Portal</span>
              )}
            </button>
          </form>

          {/* Verification Footnote */}
          <div className="pt-4 border-t border-[#2c3f16] flex items-center justify-between text-[11px] text-[#98b5a3]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#cda110]" />
              <span>MSME: {COMPANY_DATA.registrations.udyam}</span>
            </span>
            <span>Nagpur HQ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
