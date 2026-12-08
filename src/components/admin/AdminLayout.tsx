"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { Loader2, ShieldCheck, User, MessageCircle, Building2 } from "lucide-react";
import { COMPANY_DATA } from "@/lib/constants/company";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);

  useEffect(() => {
    // Skip auth check on login page
    if (pathname === "/admin/login") {
      setAuthorized(true);
      return;
    }

    const token =
      localStorage.getItem("harshika_admin_token") ||
      localStorage.getItem("xyz_admin_token");

    if (!token) {
      router.push("/admin/login");
      return;
    }

    // Verify token with /api/auth/me
    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAuthorized(true);
          setAdminUser(data.user);
        } else {
          localStorage.removeItem("harshika_admin_token");
          localStorage.removeItem("xyz_admin_token");
          router.push("/admin/login");
        }
      })
      .catch(() => {
        localStorage.removeItem("harshika_admin_token");
        localStorage.removeItem("xyz_admin_token");
        router.push("/admin/login");
      });
  }, [pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#141e0c] flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#cda110]" />
        <p className="text-sm font-serif-display font-medium text-[#fcf5e5]">
          Authenticating Harshika Overseas Executive Session...
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f7f3ec]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="bg-[#fcf5e5] border-b border-[#e2dbc9] h-16 px-8 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#1d2e11] bg-[#e2dbc9]/60 px-3 py-1 rounded-full border border-[#cda110]/40 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#a67c1c]" />
              <span>MSME: {COMPANY_DATA.registrations.udyam}</span>
            </span>
            <span className="text-xs text-[#48624a] hidden md:inline">
              Nagpur Port Dispatch & Export Hub
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#1d2e11] bg-[#1d2e11]/5 hover:bg-[#1d2e11]/10 px-3 py-1.5 rounded-full border border-[#e2dbc9] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
              <span>WhatsApp Direct Desk</span>
            </a>

            <div className="flex items-center gap-3 pl-2 border-l border-[#e2dbc9]">
              <div className="w-9 h-9 rounded-full bg-[#1d2e11] text-[#cda110] border border-[#cda110]/50 flex items-center justify-center text-xs font-bold font-serif-display shadow-sm">
                RP
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-[#1d2e11] font-serif-display">
                  {adminUser?.name || "Mr. Ravindra Brijlal Pardhi"}
                </div>
                <div className="text-[11px] text-[#a67c1c] font-semibold">
                  {adminUser?.email || "admin@harshikaoverseas.com"}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#f7f3ec]">{children}</main>
      </div>
    </div>
  );
}
