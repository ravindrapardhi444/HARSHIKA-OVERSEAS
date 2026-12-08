import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGrid } from "@/components/products/ProductGrid";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import { COMPANY_DATA } from "@/lib/constants/company";
import { PackagingSection } from "@/components/sections/PackagingSection";
import Link from "next/link";
import { Send, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Rice Products | Basmati & Non-Basmati Rice | Harshika Overseas",
  description:
    "Explore our complete range of export-grade Indian rice varieties including 1121 White Sella, Golden Sella, Steam, 1509 Basmati, IR64 Raw, IR64 Parboiled, Kali Mooch, Sona Masoori, and Swarna.",
  openGraph: {
    title: "Rice Products | Basmati & Non-Basmati Rice | Harshika Overseas",
    description:
      "Export-quality Basmati and Non-Basmati Indian rice catalog. Direct sourcing, optical Sortex cleaning, and flexible container export packaging.",
    url: "https://harshikaoverseas.com/products",
  },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs items={[{ label: "Products Catalog" }]} />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d2e11] border border-[#cda110]/40 text-[#cda110] text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Export Rice Portfolio
              </span>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#fcf5e5] mb-4">
                Export Rice Products
              </h1>
              <p className="text-[#98b5a3] text-sm sm:text-base leading-relaxed font-light">
                Browse our complete catalog of certified Indian Basmati and Non-Basmati varieties. Every batch is graded for optimum grain length, controlled moisture, low broken ratio, and optical Sortex purity.
              </p>
            </div>
          </div>
        </section>

        {/* Product Catalog with Filtering */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductGrid products={PRODUCTS_DATA} initialCategory="all" />
          </div>
        </section>

        {/* Export Packaging Section (Moved from Home as requested) */}
        <div id="packaging">
          <PackagingSection />
        </div>

        {/* Bottom CTA Banner */}
        <section className="py-16 bg-[#1d2e11] text-[#fcf5e5] border-t border-[#344622]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold">
              Require a Custom Rice Specification or CIF Quotation?
            </h3>
            <p className="text-[#98b5a3] text-sm max-w-2xl mx-auto">
              Tell us your target grain length, broken limit, packaging format, and discharge port.
            </p>
            <div className="pt-2">
              <Link
                href="/inquire"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm shadow-lg transition-all hover:scale-105"
              >
                <span>Request Container Quote</span>
                <Send className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
