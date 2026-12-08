"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  LayoutDashboard,
  Inbox,
  ShoppingBag,
  Users,
  Package,
  CalendarClock,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("harshika_admin_token");
    localStorage.removeItem("xyz_admin_token");
    router.push("/admin/login");
  };

  const navItems = [
    { href: "/admin", label: "Dashboard Overview", icon: LayoutDashboard },
    { href: "/admin/inquiries", label: "Inquiries & Quotes", icon: Inbox },
    { href: "/admin/orders", label: "Export Shipments", icon: ShoppingBag },
    { href: "/admin/buyers", label: "International Buyers", icon: Users },
    { href: "/admin/followups", label: "Trade Follow-ups", icon: CalendarClock },
    { href: "/admin/products", label: "Product Catalog", icon: Package },
    { href: "/admin/settings", label: "Company Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#141e0c] text-[#d8d2c4] flex flex-col justify-between shrink-0 min-h-screen border-r border-[#2c3f16] shadow-xl">
      <div>
        {/* Admin Header with Royal Brand Seal */}
        <div className="p-6 border-b border-[#2c3f16]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1d2e11] border-2 border-[#cda110] flex items-center justify-center text-[#cda110] font-serif-display font-bold text-base shadow-md">
              HO
            </div>
            <div>
              <div className="font-serif-display font-bold text-[#fcf5e5] text-sm tracking-tight leading-tight">
                {COMPANY_DATA.brandName.toUpperCase()}
              </div>
              <div className="text-[10px] text-[#cda110] font-semibold tracking-wider uppercase mt-0.5">
                Executive Export Desk
              </div>
            </div>
          </div>
        </div>

        {/* Executive Quick Identity */}
        <div className="px-6 py-3 bg-[#1d2e11]/60 border-b border-[#2c3f16] flex items-center justify-between text-xs">
          <div>
            <div className="font-semibold text-[#fcf5e5] text-[11px]">
              {COMPANY_DATA.leadership.name}
            </div>
            <div className="text-[10px] text-[#98b5a3]">
              {COMPANY_DATA.leadership.designation}
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="System Online" />
        </div>

        {/* Nav Links */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#2c3f16] text-[#cda110] shadow-md border border-[#cda110]/40 font-bold"
                    : "text-[#98b5a3] hover:text-[#fcf5e5] hover:bg-[#1d2e11]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#cda110]" : "text-[#98b5a3]"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Utility */}
      <div className="p-4 border-t border-[#2c3f16] space-y-2 bg-[#0e1508]/60">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs text-[#98b5a3] hover:text-[#fcf5e5] hover:bg-[#1d2e11] transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#cda110]" />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:bg-rose-950/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
