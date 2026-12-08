import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Cookie Policy | ${COMPANY_DATA.brandName}`,
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
          <h1 className="text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
            Cookie Policy
          </h1>
          <p className="text-xs text-slate-500">Updated: March 2026</p>

          <p>
            This website of <strong>{COMPANY_DATA.brandName}</strong> uses essential session cookies to support quotation submission and administrative security. We do not employ third-party tracking cookies or behavioral advertising scripts.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">Essential Cookies</h2>
          <p>
            Essential cookies are strictly required for security authentication when logging into the admin operations dashboard and maintaining state during quote form interactions.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
