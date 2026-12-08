import Link from "next/link";
import { COMPANY_DATA } from "@/lib/constants/company";
import {
  Mail,
  MapPin,
  ShieldCheck,
  Globe,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#141e0c] text-[#d8d2c4] pt-16 pb-12 border-t border-[#344622]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#2c3f16]">
          {/* Col 1: Brand & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1d2e11] border-2 border-[#cda110] flex items-center justify-center text-[#cda110] shadow-lg">
                <span className="font-serif-display text-xl font-bold tracking-tight">HO</span>
              </div>
              <div>
                <span className="font-serif-display text-2xl font-bold text-[#fcf5e5] tracking-tight block">
                  {COMPANY_DATA.brandName.toUpperCase()}
                </span>
                <span className="text-[11px] font-semibold text-[#cda110] tracking-wider uppercase block">
                  {COMPANY_DATA.natureOfBusiness}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#98b5a3] leading-relaxed">
              Harshika Overseas is an Indian rice exporter and supplier based in Nagpur, Maharashtra. We supply export-grade Basmati and Non-Basmati rice with dependable farmgate sourcing, precision optical Sortex processing, flexible packaging and global trade assistance.
            </p>

            <div className="space-y-2 pt-1 text-xs text-[#d8d2c4]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#cda110] shrink-0" />
                <span>
                  <strong className="text-[#fcf5e5]">MSME Udyam:</strong> {COMPANY_DATA.registrations.udyam}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#cda110] shrink-0" />
                <span>
                  <strong className="text-[#fcf5e5]">Signatory:</strong> {COMPANY_DATA.leadership.name} ({COMPANY_DATA.leadership.designation})
                </span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-[#cda110] font-bold text-base uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#98b5a3]">
              <li>
                <Link href="/" className="hover:text-[#fcf5e5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#fcf5e5] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#fcf5e5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#fcf5e5] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/company-profile" className="hover:text-[#fcf5e5] transition-colors">
                  Company Profile
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#fcf5e5] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/inquire" className="hover:text-[#fcf5e5] transition-colors font-semibold text-[#cda110]">
                  Inquire Now →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products & Offerings */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-[#cda110] font-bold text-base uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#98b5a3]">
              <li>
                <Link href="/products" className="hover:text-[#fcf5e5] transition-colors">
                  Basmati Rice
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#fcf5e5] transition-colors">
                  Non-Basmati Rice
                </Link>
              </li>
              <li>
                <Link href="/products#packaging" className="hover:text-[#fcf5e5] transition-colors">
                  Private Label Solutions
                </Link>
              </li>
              <li>
                <Link href="/products#packaging" className="hover:text-[#fcf5e5] transition-colors">
                  Bulk Supply & Container Loads
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact */}
          <div className="space-y-4">
            <h4 className="font-serif-display text-[#cda110] font-bold text-base uppercase tracking-wider">
              Contact
            </h4>

            <div className="space-y-3 text-xs text-[#d8d2c4]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#cda110] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {COMPANY_DATA.officeAddress.fullFormatted}
                </span>
              </div>

              <a
                href={`mailto:${COMPANY_DATA.contact.email}`}
                className="flex items-center gap-2 hover:text-[#cda110] transition-colors block"
              >
                <Mail className="w-4 h-4 text-[#cda110] shrink-0" />
                <span>{COMPANY_DATA.contact.email}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#cda110] transition-colors font-medium block"
              >
                <MessageCircle className="w-4 h-4 text-[#cda110] shrink-0" />
                <span>WhatsApp: {COMPANY_DATA.contact.whatsapp}</span>
              </a>

              <div className="pt-2">
                <Link
                  href="/inquire"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#cda110] text-[#141e0c] font-bold text-xs shadow-md hover:bg-[#e8c85c] transition-all"
                >
                  <span>Request Export Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#98b5a3] gap-4">
          <div>
            © {currentYear} Harshika Overseas. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-6 text-[11px]">
            <span className="text-[#98b5a3]/70">
              Legal Registered Name: {COMPANY_DATA.legalName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
