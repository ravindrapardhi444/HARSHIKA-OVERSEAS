import Link from "next/link";
import { Product } from "@/lib/constants/products";
import { SafeImage } from "@/components/ui/SafeImage";
import { ArrowRight, Send, CheckCircle2 } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const isBasmati = product.category === "basmati";

  return (
    <div className="bg-[#fcfbf9] rounded-2xl border border-[#e2dbc9] hover:border-[#cda110] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Product Image with Hover Zoom & Badge */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ebe4d5]">
        <SafeImage
          src={product.image}
          alt={`${product.name} - Harshika Overseas`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />

        <div className="absolute top-3 left-3 z-10">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase backdrop-blur-md shadow-sm ${
              isBasmati
                ? "bg-[#141e0c]/90 text-[#fcf5e5] border border-[#cda110]/50"
                : "bg-[#7c530a]/90 text-[#fcf5e5] border border-[#e8c85c]/40"
            }`}
          >
            {isBasmati ? "BASMATI RICE" : "NON-BASMATI RICE"}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 z-10">
          <span className="text-[10px] font-mono font-medium text-white/90 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded">
            HSN: {product.hsnCode}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#141e0c] group-hover:text-[#2c3f16] transition-colors mb-2 leading-snug">
            <Link href={`/products/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-[#48624a] line-clamp-2 leading-relaxed mb-4">
            {product.shortDescription}
          </p>

          {/* Quick Specification Attributes */}
          <div className="bg-[#f3ede1] rounded-xl p-3.5 space-y-2 border border-[#e2dbc9]/70 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[#6c7d62]">Grain Length:</span>
              <span className="font-bold text-[#141e0c]">
                {product.specs.grainLength || "Specifications available on request"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#6c7d62]">Moisture:</span>
              <span className="font-semibold text-[#141e0c]">
                {product.specs.moisture || "Specifications available on request"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#6c7d62]">Broken Ratio:</span>
              <span className="font-semibold text-[#141e0c]">
                {product.specs.broken || "Specifications available on request"}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Specs & Details + Request Quote */}
        <div className="pt-5 mt-4 border-t border-[#e2dbc9] grid grid-cols-2 gap-2.5 items-center">
          <Link
            href={`/products/${product.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#2c3f16]/30 hover:border-[#141e0c] bg-white text-[#141e0c] hover:bg-[#e8e0d0] font-semibold text-xs transition-colors shadow-sm text-center"
          >
            <span>Specs & Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/inquire?product=${encodeURIComponent(product.name)}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-xs transition-all shadow-md text-center border border-[#cda110]/40"
          >
            <span>Request Quote</span>
            <Send className="w-3 h-3 text-[#cda110]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
