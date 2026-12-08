"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS_DATA, Product } from "@/lib/constants/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

export function HomeFeaturedProducts() {
  const [filter, setFilter] = useState<"all" | "basmati" | "non-basmati">("all");

  // Pick top 6 representative products: 3 Basmati + 3 Non-Basmati
  const featuredIds = [
    "1121-white-sella",
    "1121-golden-sella",
    "1121-steam",
    "ir64-raw",
    "ir64-parboiled",
    "sona-masoori",
  ];

  const featured = PRODUCTS_DATA.filter((p) => featuredIds.includes(p.id));

  const filtered =
    filter === "all" ? featured : featured.filter((p) => p.category === filter);

  return (
    <section className="py-20 bg-[#f7f3ec] border-b border-[#e2dbc9]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#a67c1c] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#cda110]" />
              Export-Grade Varieties
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141e0c] tracking-tight">
              Featured Rice Selections
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#48624a] leading-relaxed">
              Explore our core export varieties, prepared with stringent Sortex grading, optimal moisture control, and customized export bagging.
            </p>
          </div>

          {/* Category Tabs: All, Basmati, Non-Basmati */}
          <div className="flex items-center gap-2 p-1.5 bg-[#ebe4d5] rounded-full self-start md:self-auto border border-[#e2dbc9]">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === "all"
                  ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                  : "text-[#2c3f16] hover:text-[#141e0c]"
              }`}
            >
              All Featured
            </button>
            <button
              onClick={() => setFilter("basmati")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === "basmati"
                  ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                  : "text-[#2c3f16] hover:text-[#141e0c]"
              }`}
            >
              Basmati Rice
            </button>
            <button
              onClick={() => setFilter("non-basmati")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === "non-basmati"
                  ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                  : "text-[#2c3f16] hover:text-[#141e0c]"
              }`}
            >
              Non-Basmati Rice
            </button>
          </div>
        </div>

        {/* 6 Featured Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Products CTA Link */}
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#141e0c] hover:bg-[#2c3f16] text-[#fcf5e5] font-semibold text-sm shadow-md transition-all hover:scale-105 border border-[#cda110]/40"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-[#cda110]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
