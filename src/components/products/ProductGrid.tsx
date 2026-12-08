"use client";

import { useState } from "react";
import { Product } from "@/lib/constants/products";
import { ProductCard } from "./ProductCard";
import { Search } from "lucide-react";

export function ProductGrid({
  products,
  initialCategory = "all",
}: {
  products: Product[];
  initialCategory?: "all" | "basmati" | "non-basmati";
}) {
  const [filter, setFilter] = useState<"all" | "basmati" | "non-basmati">(initialCategory);
  const [search, setSearch] = useState("");

  const basmatiCount = products.filter((p) => p.category === "basmati").length;
  const nonBasmatiCount = products.filter((p) => p.category === "non-basmati").length;

  const filtered = products.filter((p) => {
    const matchesCategory = filter === "all" || p.category === filter;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.variety.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#fcfbf9] p-4 sm:p-5 rounded-2xl border border-[#e2dbc9] shadow-sm">
        {/* Category Tabs: All, Basmati, Non-Basmati */}
        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === "all"
                ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                : "bg-[#ebe4d5] text-[#2c3f16] hover:bg-[#e2dbc9]"
            }`}
          >
            All Rice ({products.length})
          </button>
          <button
            onClick={() => setFilter("basmati")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === "basmati"
                ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                : "bg-[#ebe4d5] text-[#2c3f16] hover:bg-[#e2dbc9]"
            }`}
          >
            Basmati Rice ({basmatiCount})
          </button>
          <button
            onClick={() => setFilter("non-basmati")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              filter === "non-basmati"
                ? "bg-[#141e0c] text-[#fcf5e5] shadow-sm"
                : "bg-[#ebe4d5] text-[#2c3f16] hover:bg-[#e2dbc9]"
            }`}
          >
            Non-Basmati Rice ({nonBasmatiCount})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#a67c1c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search rice variety..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-[#e2dbc9] rounded-xl text-xs sm:text-sm text-[#141e0c] focus:outline-none focus:border-[#cda110] transition-colors"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#fcfbf9] rounded-2xl border border-[#e2dbc9] p-8">
          <p className="text-[#48624a] font-medium text-sm">
            No rice varieties match your search criteria &quot;{search}&quot;.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setFilter("all");
            }}
            className="mt-4 px-5 py-2.5 bg-[#141e0c] text-[#fcf5e5] rounded-full text-xs font-semibold hover:bg-[#2c3f16] transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
