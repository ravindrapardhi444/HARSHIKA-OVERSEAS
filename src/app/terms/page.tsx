import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Terms of Trade & Commercial Conditions | ${COMPANY_DATA.brandName}`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Terms of Trade" }]} />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
          <h1 className="text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
            Commercial Terms & Trade Conditions
          </h1>
          <p className="text-xs text-slate-500">Effective from: March 2026</p>

          <p>
            Welcome to the export portal of <strong>{COMPANY_DATA.brandName}</strong> (Legal Entity: <strong>{COMPANY_DATA.legalName}</strong>). All quotations, proforma contracts, and international rice shipments are governed by international trade regulations and the following general commercial conditions:
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">1. IncoTerms & Quotations</h2>
          <p>
            All price offers are quoted in United States Dollars (USD) or contracted currency based on Incoterms® 2020 (CIF, FOB, CFR, or EXW). Quotations remain valid for the timeframe stated in the Proforma Invoice due to fluctuations in raw paddy rates and ocean shipping freight.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">2. Quality & Specifications</h2>
          <p>
            Grain specifications (moisture, broken percentage, purity, and grain length) correspond to the contracted batch parameters. Pre-shipment inspection certificates from accredited testing agencies (such as SGS or Bureau Veritas) constitute final proof of quality prior to container stuffing.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">3. Commercial Documentation</h2>
          <p>
            Shipments are executed with standard export documentation: Clean on Board Bill of Lading, Commercial Invoice, Packing List, Certificate of Origin, Phytosanitary Certificate, and Fumigation Certificate.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">4. Applicable Jurisdiction</h2>
          <p>
            Commercial disputes shall be governed by applicable Indian commercial law with jurisdiction in Nagpur, Maharashtra, India, unless specifically agreed under international arbitration in the sales contract.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
