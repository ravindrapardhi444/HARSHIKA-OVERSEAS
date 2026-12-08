import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGrid } from "@/components/products/ProductGrid";
import { PRODUCTS_DATA } from "@/lib/constants/products";
import { COMPANY_DATA } from "@/lib/constants/company";

export const metadata = {
  title: `Premium Basmati Rice Exporter (9 Varieties) | ${COMPANY_DATA.brandName}`,
  description:
    "Export supplier of Indian Basmati Rice: 1121 White Sella, 1121 Golden Sella, 1121 Steam, 1509 Sella/Steam, and 1401 Sella/Steam. Optical Sortex cleaned with elongation up to 2.5x.",
};

export default function BasmatiRicePage() {
  const basmatiProducts = PRODUCTS_DATA.filter((p) => p.category === "basmati");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: "Basmati Rice (9 Varieties)" },
        ]}
      />

      <main className="flex-1">
        <section className="bg-emerald-950 text-white py-16 border-b border-emerald-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 block">
                Royal Indian Aromatic Grain
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Premium Basmati Rice Portfolio
              </h1>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                Featuring our 9 world-class Basmati selections across 1121, 1509, and 1401 varieties in White Sella, Golden Sella, and Steam processes.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductGrid products={basmatiProducts} initialCategory="basmati" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
