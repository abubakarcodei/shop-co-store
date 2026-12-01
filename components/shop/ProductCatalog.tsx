"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown, ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/ui/ProductCard";

interface ProductCatalogProps {
  title: string;
  products: Product[];
  onOpenMobileFilters: () => void;
}

export function ProductCatalog({
  title,
  products,
  onOpenMobileFilters,
}: ProductCatalogProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("Most Popular");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortOptions = ["Most Popular", "Newest", "Price: Low to High", "Price: High to Low"];

  return (
    <div className="flex-1 flex flex-col space-y-6">
      {/* Catalog Header Bar (Figma 26:855 desktop / 38:234 mobile) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center justify-between w-full sm:w-auto">
          <h1 className="font-integral text-2xl sm:text-3xl md:text-[32px] font-black text-black">
            {title}
          </h1>

          {/* Mobile Count & Filter Button (Figma 38:234) */}
          <div className="flex items-center gap-3 lg:hidden">
            <span className="text-xs sm:text-sm text-black/60">Showing 1-10 of 100 Products</span>
            <button
              type="button"
              onClick={onOpenMobileFilters}
              className="p-2 sm:p-2.5 rounded-full bg-[#F0F0F0] text-black hover:bg-neutral-200 transition"
              aria-label="Open filters"
            >
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 rotate-90" />
            </button>
          </div>
        </div>

        {/* Desktop Count & Sort By */}
        <div className="hidden sm:flex items-center justify-end gap-3 text-sm text-black/60">
          <span>Showing 1-10 of 100 Products</span>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-1 font-medium text-black hover:text-black/70 py-1"
            >
              <span>Sort by:</span>
              <span className="font-semibold">{sortBy}</span>
              <ChevronDown className="w-4 h-4 text-black" />
            </button>

            {isSortOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-black/10 rounded-xl shadow-lg p-1 z-30">
                {sortOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setSortBy(opt);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition ${
                      sortBy === opt
                        ? "bg-black text-white"
                        : "text-black/80 hover:bg-neutral-100"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid (3 cols on desktop, 2 cols on mobile) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination Bar (Figma 26:855: Line 9) */}
      <div className="pt-6 mt-8 border-t border-black/10 flex items-center justify-between text-sm font-medium">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-black/10 hover:border-black text-black disabled:opacity-40 disabled:hover:border-black/10 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex items-center gap-1 sm:gap-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                currentPage === page
                  ? "bg-black/10 font-bold text-black"
                  : "text-black/50 hover:text-black hover:bg-neutral-100"
              }`}
            >
              {page}
            </button>
          ))}
          <span className="px-1 text-black/40">...</span>
          {[8, 9, 10].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                currentPage === page
                  ? "bg-black/10 font-bold text-black"
                  : "text-black/50 hover:text-black hover:bg-neutral-100"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={currentPage === 10}
          onClick={() => setCurrentPage((p) => Math.min(10, p + 1))}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-black/10 hover:border-black text-black disabled:opacity-40 disabled:hover:border-black/10 transition"
        >
          <span className="hidden sm:inline">Next</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
