"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { PRODUCTS_DATA } from "@/lib/constants/products";

export function PremiumGrainsShowcase() {
  const [filter, setFilter] = useState<"all" | "basmati" | "non-basmati">("all");

  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 relative overflow-hidden bg-[#f7f3ec]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#a67c1c] block mb-2">
            International Export Grade Catalog
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#2c3f16] font-bold">
            Premium Grains Showcase
          </h2>
          <div className="mt-3 w-20 h-1 bg-[#cda110] rounded-full" />
          <p className="mt-4 text-[#48624a] text-sm md:text-base max-w-2xl leading-relaxed">
            Explore our laboratory-tested portfolio of extra-long aromatic Basmati and commercial high-yield Non-Basmati varieties, packaged to international standards.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#1d2e11] hover:text-[#b07a16] transition-colors border-b-2 border-[#1d2e11] pb-1 w-fit"
        >
          <span>View All 16 Certified Varieties</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter Tabs (NeemSai style) */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex rounded-full bg-[#e2dbc9]/60 p-1.5 border border-[#e2dbc9] shadow-inner">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
              filter === "all"
                ? "bg-[#1d2e11] text-[#fcf5e5] shadow-md scale-105"
                : "text-[#2c3f16] hover:text-[#1d2e11] hover:bg-[#f7f3ec]/60"
            }`}
          >
            All Grains
          </button>
          <button
            onClick={() => setFilter("basmati")}
            className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
              filter === "basmati"
                ? "bg-[#1d2e11] text-[#fcf5e5] shadow-md scale-105"
                : "text-[#2c3f16] hover:text-[#1d2e11] hover:bg-[#f7f3ec]/60"
            }`}
          >
            Premium Basmati
          </button>
          <button
            onClick={() => setFilter("non-basmati")}
            className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
              filter === "non-basmati"
                ? "bg-[#1d2e11] text-[#fcf5e5] shadow-md scale-105"
                : "text-[#2c3f16] hover:text-[#1d2e11] hover:bg-[#f7f3ec]/60"
            }`}
          >
            Non-Basmati Grains
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.slice(0, 6).map((product) => {
          return (
            <div
              key={product.id}
              className="group flex flex-col h-full bg-white border-t-4 border-[#2c3f16] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl shadow-md border-x border-b border-[#e2dbc9]"
            >
              {/* Product Visual Header */}
              <div className="relative mb-6 overflow-hidden rounded-xl aspect-[4/3] w-full bg-[#f7f3ec] border border-[#e2dbc9]/60 flex items-center justify-center p-4">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: product.category === "basmati"
                      ? "url('https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800')"
                      : "url('https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex rounded-full border border-[#cda110]/50 bg-[#1d2e11]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#cda110] backdrop-blur-sm">
                    {product.category === "basmati" ? "BASMATI" : "NON-BASMATI"}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 z-10 flex justify-between items-center text-xs text-white">
                  <span className="font-medium bg-black/40 px-2.5 py-0.5 rounded backdrop-blur-sm">
                    HSN: {product.hsnCode}
                  </span>
                  <span className="font-bold text-[#cda110]">
                    Purity: {product.specs.purity}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif-display text-2xl font-bold text-[#1d2e11] mb-2 group-hover:text-[#a67c1c] transition-colors duration-300">
                {product.name}
              </h3>

              <p className="text-[#48624a] text-xs sm:text-sm leading-relaxed mb-6 font-light line-clamp-2">
                {product.shortDescription}
              </p>

              {/* Specs Box */}
              <div className="mt-auto pt-6 border-t border-[#e2dbc9] grid grid-cols-2 gap-4 text-left">
                <div>
                  <span className="block text-[10px] text-[#a67c1c] uppercase tracking-wider font-bold mb-1">
                    Grain Length
                  </span>
                  <p className="font-sans font-semibold text-[#1d2e11] text-xs sm:text-sm">
                    {product.specs.grainLength}
                  </p>
                </div>
                <div>
                  <span className="block text-[10px] text-[#a67c1c] uppercase tracking-wider font-bold mb-1">
                    Moisture
                  </span>
                  <p className="font-sans font-semibold text-[#1d2e11] text-xs sm:text-sm">
                    {product.specs.moisture}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 flex items-center justify-between gap-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d2e11] hover:text-[#b07a16] transition-colors"
                >
                  <span>Specs & Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href={`/request-quote?product=${encodeURIComponent(product.name)}`}
                  className="px-4 py-2 rounded-full bg-[#1d2e11] text-[#fcf5e5] hover:bg-[#2c3f16] text-xs font-semibold shadow-sm transition-all"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
