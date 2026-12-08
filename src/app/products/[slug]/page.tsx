import { notFound } from "next/navigation";
import { PRODUCTS_DATA, findProductBySlug } from "@/lib/constants/products";
import { COMPANY_DATA } from "@/lib/constants/company";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductSpecificationTable } from "@/components/products/ProductSpecificationTable";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  Utensils,
  ArrowRight,
  ShieldCheck,
  Send,
  Phone,
  FileCheck2,
  Truck,
  Globe,
} from "lucide-react";

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  PRODUCTS_DATA.forEach((p) => {
    params.push({ slug: p.slug });
    if (p.legacySlugs) {
      p.legacySlugs.forEach((s) => {
        params.push({ slug: s });
      });
    }
  });
  return params;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = findProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found | Harshika Overseas" };

  return {
    title: `${product.name} | Export Specifications | ${COMPANY_DATA.brandName}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Export Specifications | ${COMPANY_DATA.brandName}`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = findProductBySlug(params.slug);
  if (!product) notFound();

  const isBasmati = product.category === "basmati";

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ec]">
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: product.categoryDisplayName, href: "/products" },
          { label: product.name },
        ]}
      />

      <main className="flex-1">
        {/* Product Hero Header */}
        <section className="bg-[#141e0c] text-white py-16 sm:py-20 border-b border-[#344622]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
              {/* Product Info */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      isBasmati
                        ? "bg-[#1d2e11] text-[#e8c85c] border border-[#cda110]/50"
                        : "bg-[#7c530a] text-[#fcf5e5] border border-[#e8c85c]/40"
                    }`}
                  >
                    {isBasmati ? "BASMATI RICE" : "NON-BASMATI RICE"}
                  </span>
                  <span className="text-xs font-mono text-[#d8d2c4] bg-[#1d2e11] border border-[#344622] px-3 py-1 rounded-full">
                    HSN Code: {product.hsnCode}
                  </span>
                  <span className="text-xs text-[#98b5a3]">
                    Variety: {product.variety}
                  </span>
                </div>

                <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#fcf5e5]">
                  {product.name}
                </h1>

                <p className="text-[#98b5a3] text-base sm:text-lg leading-relaxed max-w-3xl font-light">
                  {product.shortDescription}
                </p>
              </div>

              {/* CTAs */}
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-end">
                <Link
                  href={`/inquire?product=${encodeURIComponent(product.name)}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-sm shadow-xl transition-all hover:scale-105"
                >
                  <span>Request Export Quote</span>
                  <Send className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY_DATA.contact.whatsappRaw}?text=${encodeURIComponent(
                    `Hello Harshika Overseas, I would like to inquire about FOB/CIF pricing for ${product.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1d2e11] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-xs border border-[#cda110]/40 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#cda110]" />
                  <span>WhatsApp Trade Desk</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Product Visual & Specifications Section */}
        <section className="py-16 bg-white border-b border-[#e2dbc9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Large Image & Detailed Descriptions */}
              <div className="lg:col-span-6 space-y-8">
                {/* Large Product Image */}
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#f3ede1] border-2 border-[#e2dbc9] shadow-lg">
                  <SafeImage
                    src={product.image}
                    alt={`${product.name} - Commercial Indian Export Rice`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 text-xs font-semibold text-white/90 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">
                    {product.name}
                  </div>
                </div>

                {/* Long Overview */}
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-[#141e0c] mb-3">
                    Product Overview & Grain Integrity
                  </h2>
                  <p className="text-sm sm:text-base text-[#48624a] leading-relaxed">
                    {product.longDescription}
                  </p>
                </div>

                {/* Key Quality Attributes */}
                <div>
                  <h3 className="font-serif-display text-lg font-bold text-[#141e0c] mb-3">
                    Key Quality Attributes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f3ec] border border-[#e2dbc9]/70 text-xs sm:text-sm text-[#2c3f16]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#a67c1c] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Culinary Applications */}
                <div>
                  <h3 className="font-serif-display text-lg font-bold text-[#141e0c] mb-3 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-[#a67c1c]" />
                    <span>Commercial & Culinary Applications</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.cookingApplications.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-full bg-[#f3ede1] text-[#141e0c] border border-[#e2dbc9] text-xs font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Specification Table & Export Details */}
              <div className="lg:col-span-6 space-y-8">
                {/* Specifications */}
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-[#141e0c] mb-4">
                    Technical Specifications
                  </h2>
                  <ProductSpecificationTable specs={product.specs} />
                </div>

                {/* Packaging Formats */}
                <div className="p-6 rounded-2xl bg-[#fcfbf9] border border-[#e2dbc9]">
                  <h3 className="font-serif-display text-lg font-bold text-[#141e0c] mb-3 flex items-center gap-2">
                    <Package className="w-5 h-5 text-[#a67c1c]" />
                    <span>Packaging Options</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.packagingOptions.map((pkg, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-white border border-[#e2dbc9] text-xs font-semibold text-[#141e0c] shadow-sm"
                      >
                        ✓ {pkg}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Export & Trade Information */}
                <div className="p-6 rounded-2xl bg-[#141e0c] text-[#fcf5e5] border border-[#344622] space-y-4">
                  <div className="flex items-center gap-2 text-[#cda110] font-bold text-sm">
                    <Globe className="w-4 h-4" />
                    <span>International Trade & Shipping Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#d8d2c4]">
                    <div>
                      <span className="text-[#98b5a3] block">Shipment Formats:</span>
                      <strong className="text-white">20ft / 40ft FCL Container Loads</strong>
                    </div>
                    <div>
                      <span className="text-[#98b5a3] block">Pricing Terms:</span>
                      <strong className="text-white">CIF, FOB, CFR Global Ports</strong>
                    </div>
                    <div>
                      <span className="text-[#98b5a3] block">Documentation:</span>
                      <strong className="text-white">Phytosanitary, BL, Origin, Fumigation</strong>
                    </div>
                    <div>
                      <span className="text-[#98b5a3] block">Discharge Ports:</span>
                      <strong className="text-white">Middle East, Africa, Europe, Asia</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#344622]">
                    <Link
                      href={`/inquire?product=${encodeURIComponent(product.name)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#cda110] hover:bg-[#e8c85c] text-[#141e0c] font-bold text-xs shadow-md transition-all"
                    >
                      <span>Inquire for {product.name}</span>
                      <Send className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
