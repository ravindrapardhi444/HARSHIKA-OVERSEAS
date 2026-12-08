import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CompanyRegistrationTable } from "@/components/home/CompanyRegistrationTable";
import { COMPANY_DATA } from "@/lib/constants/company";
import { Building2, ShieldCheck, MapPin, User, Mail, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Company Profile | Harshika Overseas",
  description:
    "Official corporate profile and statutory MSME registrations of Harshika Overseas, Nagpur, Maharashtra, India. Leadership under Mr. Ravindra Brijlal Pardhi.",
  openGraph: {
    title: "Company Profile | Harshika Overseas",
    description:
      "Verified statutory and corporate details of Harshika Overseas Proprietorship, Nagpur, India.",
    url: "https://harshikaoverseas.com/company-profile",
  },
};

export default function CompanyProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "Company Profile" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
                Official Corporate Disclosures
              </span>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5] mb-4">
                Company Profile & Registration
              </h1>
              <p className="text-[#98b5a3] text-sm sm:text-base leading-relaxed font-light">
                Complete, verified statutory and administrative profile of our export enterprise based in Nagpur, Maharashtra, India.
              </p>
            </div>
          </div>
        </section>

        {/* Corporate Highlights 3-Card Grid */}
        <section className="py-12 bg-white border-b border-[#e2dbc9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#fcfbf9] border border-[#e2dbc9] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display font-bold text-[#141e0c] text-base mb-1">
                  Legal Entity Name
                </h3>
                <p className="text-sm font-semibold text-[#141e0c]">
                  {COMPANY_DATA.legalName}
                </p>
                <p className="text-xs text-[#6c7d62] mt-1">
                  Brand: {COMPANY_DATA.brandName} • {COMPANY_DATA.natureOfBusiness}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fcfbf9] border border-[#e2dbc9] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center mb-4">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display font-bold text-[#141e0c] text-base mb-1">
                  Leadership / Signatory
                </h3>
                <p className="text-sm font-semibold text-[#141e0c]">
                  {COMPANY_DATA.leadership.name}
                </p>
                <p className="text-xs text-[#6c7d62] mt-1">
                  {COMPANY_DATA.leadership.designation}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fcfbf9] border border-[#e2dbc9] shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#141e0c] text-[#cda110] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display font-bold text-[#141e0c] text-base mb-1">
                  Udyam (MSME) Registration
                </h3>
                <p className="font-mono text-sm font-bold text-[#141e0c]">
                  {COMPANY_DATA.registrations.udyam}
                </p>
                <p className="text-xs text-[#6c7d62] mt-1">
                  Govt. of India Ministry of MSME
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Official Statutory Disclosures Table (Relocated from Home) */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CompanyRegistrationTable />
          </div>
        </section>

        {/* Commercial Inquiries CTA */}
        <section className="py-16 bg-[#141e0c] text-[#fcf5e5] border-t border-[#344622]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold">
              Require Trade Verification or Formal Documentation?
            </h3>
            <p className="text-[#98b5a3] text-sm max-w-2xl mx-auto">
              Statutory documents, banking coordinates, and trade references are shared during formal contract execution.
            </p>
            <div className="pt-2">
              <Link
                href="/inquire"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm shadow-lg transition-all"
              >
                <span>Request Commercial Quotation</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
