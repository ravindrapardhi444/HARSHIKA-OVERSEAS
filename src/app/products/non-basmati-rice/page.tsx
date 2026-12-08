import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGrid } from "@/components/products/ProductGrid";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Non-Basmati & Heritage Rice Exporter (7 Varieties) | ${COMPANY_DATA.brandName}`,
  description:
    "Indian Non-Basmati Rice exporter: IR64 Raw (5% & 25% broken), IR64 Parboiled (5% & 25% broken), Chinnor Aromatic Rice, Sona Masoori, and Swarna Rice.",
};

export default function NonBasmatiRicePage() {
  const nonBasmatiProducts = PRODUCTS_DATA.filter((p) => p.category === "non-basmati");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: "Non-Basmati Rice (7 Varieties)" },
        ]}
      />

      <main className="flex-1">
        <section className="bg-amber-950 text-white py-16 border-b border-amber-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 block">
                High-Volume Staple & Heritage Rice
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Non-Basmati Rice Portfolio
              </h1>
              <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
                Featuring our 7 versatile non-basmati varieties including IR64 Raw & Parboiled, GI-celebrated Chinnor Aromatic, Sona Masoori, and Swarna.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductGrid products={nonBasmatiProducts} initialCategory="non-basmati" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
