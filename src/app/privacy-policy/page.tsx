import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Privacy Policy | ${COMPANY_DATA.brandName}`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
          <h1 className="text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">Last updated: March 2026</p>

          <p>
            This Privacy Policy outlines how <strong>{COMPANY_DATA.brandName}</strong> (operated under the legal firm <strong>{COMPANY_DATA.legalName}</strong>) collects, uses, and safeguards commercial information collected through our website and trade inquiry channels.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">1. Information We Collect</h2>
          <p>
            When you request a quotation or contact our export desk, we collect business information including your name, company name, business email, phone/WhatsApp number, destination discharge port, country, and specific product requirements.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">2. How We Use Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To formulate and issue official proforma quotations and CIF/FOB freight estimates.</li>
            <li>To coordinate international shipping documentation and quality inspection reports.</li>
            <li>To provide shipment milestone notifications and customer service updates.</li>
          </ul>

          <h2 className="text-lg font-bold text-slate-900 pt-2">3. Data Confidentiality</h2>
          <p>
            We do not sell, rent, or trade commercial buyer data to third-party marketing entities. Information is only shared with certified logistics shipping lines and customs documentation brokers strictly for order execution.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">4. Contact Information</h2>
          <p>
            For any privacy or data inquiries, please write to: <br />
            <strong>{COMPANY_DATA.legalName}</strong><br />
            Email: {COMPANY_DATA.contact.email} | Address: {COMPANY_DATA.officeAddress.fullFormatted}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
