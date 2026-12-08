"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  Menu,
  X,
  Globe,
  Phone,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Company Profile", href: "/company-profile" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#f7f3ec]/95 backdrop-blur-md border-b border-[#e2dbc9]/80 shadow-sm transition-all duration-300">
      {/* Top Utility Strip */}
      <div className="bg-[#141e0c] text-[#f7f3ec] text-xs py-2 border-b border-[#2c3f16] hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5 text-[#fcf5e5]">
              <Globe className="w-3.5 h-3.5 text-[#cda110]" />
              <span className="font-light">Indian Rice Exporter • Direct Farmgate to Global Ports</span>
            </span>
          </div>
          <div className="flex items-center space-x-5">
            <a
              href={`mailto:${COMPANY_DATA.contact.email}`}
              className="flex items-center gap-1.5 text-[#d8d2c4] hover:text-[#cda110] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#cda110]" />
              <span>{COMPANY_DATA.contact.email}</span>
            </a>
            <span className="text-[#344622]">|</span>
            <a
              href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#d8d2c4] hover:text-[#cda110] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#cda110]" />
              <span>{COMPANY_DATA.contact.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Identity / Logo */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-full bg-[#141e0c] border-2 border-[#cda110] flex items-center justify-center text-[#cda110] shadow-md group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif-display text-lg font-bold tracking-tight">HO</span>
            </div>
            <div>
              <span className="font-serif-display text-xl sm:text-2xl font-bold text-[#141e0c] tracking-tight block leading-tight group-hover:text-[#2c3f16] transition-colors">
                {COMPANY_DATA.brandName.toUpperCase()}
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#a67c1c] tracking-wider uppercase block">
                Rice Exporter • Supplier • Trader
              </span>
            </div>
          </Link>

          {/* Desktop Primary Navigation: ONLY Home, Products, About Us, Blog, Company Profile, Contact, Inquire Now */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                    active
                      ? "text-[#141e0c] font-semibold bg-[#e8e0d0] border border-[#cda110]/30 shadow-sm"
                      : "text-[#2c3f16] hover:text-[#141e0c] hover:bg-[#e2dbc9]/50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA Button: Inquire Now */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/inquire"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-sm shadow-md border border-[#cda110]/40 transition-all hover:shadow-lg active:scale-95"
            >
              <span>Inquire Now</span>
              <Send className="w-3.5 h-3.5 text-[#cda110]" />
            </Link>
          </div>

          {/* Mobile Menu Button & Quote CTA */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/inquire"
              className="px-3 py-1.5 rounded-full bg-[#141e0c] text-[#fcf5e5] text-xs font-semibold border border-[#cda110]/40"
            >
              Inquire
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-[#141e0c] hover:bg-[#e2dbc9]/50 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Accessible, Clean, No Overflow) */}
      {isOpen && (
        <div className="lg:hidden bg-[#fcf5e5] border-t border-[#e2dbc9] px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fade-in-up">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#e8e0d0] text-[#141e0c] font-semibold border-l-4 border-[#cda110]"
                    : "text-[#2c3f16] hover:bg-[#e2dbc9]/60 hover:text-[#141e0c]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-[#e2dbc9]">
            <Link
              href="/inquire"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#141e0c] text-[#fcf5e5] font-semibold text-sm shadow-md border border-[#cda110]/40"
            >
              <span>Inquire Now</span>
              <Send className="w-4 h-4 text-[#cda110]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
