import { COMPANY_DATA } from "@/lib/constants/company";
import { ShieldCheck, Building2, User, MapPin, Landmark, Briefcase } from "lucide-react";

export function CompanyRegistrationTable() {
  return (
    <section className="py-20 bg-[#faf8f5] border-b border-[#e2dbc9]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
            Statutory Transparency
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1d2e11]">
            Official Company Profile & Registration
          </h2>
          <div className="mt-3 w-20 h-1 bg-[#cda110] rounded-full" />
          <p className="text-[#48624a] text-sm md:text-base mt-3 leading-relaxed">
            Verifiable corporate profile and registered MSME credentials from our official filings in Nagpur, Maharashtra.
          </p>
        </div>

        <div className="bg-[#fcf5e5] rounded-2xl border border-[#e2dbc9] overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1d2e11] text-[#fcf5e5] text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6">Company Attribute</th>
                  <th className="py-4 px-6">Official Registration Details</th>
                  <th className="py-4 px-6">Status / Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dbc9] text-[#2c3f16]">
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#a67c1c]" />
                    Legal Registered Name
                  </td>
                  <td className="py-4 px-6 font-semibold text-[#1d2e11]">
                    {COMPANY_DATA.legalName}
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#1d2e11] text-[#cda110]">
                      Verified Firm
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold">Brand Trade Name</td>
                  <td className="py-4 px-6 font-semibold text-[#1d2e11]">
                    {COMPANY_DATA.brandName}
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-[#a67c1c] font-semibold">Authoritative Export Brand</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#a67c1c]" />
                    Nature of Business
                  </td>
                  <td className="py-4 px-6 font-medium text-[#1d2e11]">
                    {COMPANY_DATA.natureOfBusiness}
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs font-semibold text-[#2c3f16] bg-[#e2dbc9]/60 px-2.5 py-1 rounded-full">
                      Commercial Export
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <User className="w-4 h-4 text-[#a67c1c]" />
                    Leadership / Signatory
                  </td>
                  <td className="py-4 px-6 font-semibold text-[#1d2e11]">
                    {COMPANY_DATA.leadership.name} ({COMPANY_DATA.leadership.designation})
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-[#48624a] font-medium">Proprietor & Director</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#a67c1c]" />
                    Udyam (MSME) Registration No.
                  </td>
                  <td className="py-4 px-6 font-mono font-bold text-[#1d2e11]">
                    {COMPANY_DATA.registrations.udyam}
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#cda110]/20 text-[#1d2e11] border border-[#cda110]/40">
                      Govt. of India MSME
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#a67c1c]" />
                    Registered Office Address
                  </td>
                  <td className="py-4 px-6 font-medium text-[#1d2e11] leading-relaxed">
                    {COMPANY_DATA.officeAddress.fullFormatted}
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-[#48624a]">Nagpur, Maharashtra - 440022</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold">Incorporation & Structure</td>
                  <td className="py-4 px-6 text-[#48624a]">
                    Proprietorship Entity registered under Ministry of MSME, Government of India
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-[#a67c1c] font-semibold">Active & In Good Standing</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold">GSTIN / IEC / PAN Documentation</td>
                  <td className="py-4 px-6 text-[#48624a]">
                    Statutory export licensing, tax documents, and verification copies furnished with Proforma Invoice
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e2dbc9] text-[#1d2e11]">
                      Available on Request
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-[#f7f3ec]/80 transition-colors">
                  <td className="py-4 px-6 font-bold flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-[#a67c1c]" />
                    Bankers & Trade Finance
                  </td>
                  <td className="py-4 px-6 text-[#48624a]">
                    Official international export banking coordinates provided for confirmed Letter of Credit (L/C) & T/T
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e2dbc9] text-[#1d2e11]">
                      Contract Stage
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
