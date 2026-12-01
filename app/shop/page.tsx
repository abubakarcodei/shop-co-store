"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/icons";
import { TopBanner } from "@/components/layout/TopBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Newsletter } from "@/components/layout/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { MobileFilterSheet } from "@/components/shop/MobileFilterSheet";
import { ProductCatalog } from "@/components/shop/ProductCatalog";
import { ALL_PRODUCTS, CATEGORY_PRODUCTS } from "@/data/mock-data";

function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "";
  const styleParam = searchParams.get("style") || "casual";
  const onSaleParam = searchParams.get("onSale") === "true";

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [selectedStyle, setSelectedStyle] = useState<string>(styleParam);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  // Filter products matching category, dressStyle or onSale
  const filteredProducts = useMemo(() => {
    if (onSaleParam) {
      const match = ALL_PRODUCTS.filter((p) => p.discountPercentage && p.discountPercentage > 0);
      return match.length > 0 ? match : CATEGORY_PRODUCTS;
    }
    if (selectedCategory) {
      const match = ALL_PRODUCTS.filter((p) => p.category === selectedCategory);
      return match.length > 0 ? match : CATEGORY_PRODUCTS;
    }
    if (selectedStyle && selectedStyle.toLowerCase() !== "casual") {
      const match = ALL_PRODUCTS.filter((p) => p.dressStyle.toLowerCase() === selectedStyle.toLowerCase());
      return match.length > 0 ? match : CATEGORY_PRODUCTS;
    }
    return CATEGORY_PRODUCTS;
  }, [selectedCategory, selectedStyle, onSaleParam]);

  const displayTitle = useMemo(() => {
    if (onSaleParam) return "On Sale";
    if (selectedCategory) {
      return selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
    }
    if (selectedStyle) {
      return selectedStyle.charAt(0).toUpperCase() + selectedStyle.slice(1);
    }
    return "Casual";
  }, [selectedCategory, selectedStyle, onSaleParam]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        {/* Breadcrumbs (Figma 26:855) */}
        <nav className="flex items-center gap-2 text-sm text-black/60 mb-6">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-black/40" />
          <span className="text-black font-medium">{displayTitle}</span>
        </nav>

        {/* 2-Column Catalog Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Desktop Left Sidebar (Figma 29:1218) */}
          <div className="hidden lg:block w-[295px] flex-shrink-0">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              selectedStyle={selectedStyle}
              onSelectStyle={(st) => setSelectedStyle(st)}
            />
          </div>

          {/* Right Product Grid and Controls */}
          <ProductCatalog
            title={displayTitle}
            products={filteredProducts}
            onOpenMobileFilters={() => setIsMobileFiltersOpen(true)}
          />
        </div>

        {/* Mobile Filter Drawer (Figma 38:679) */}
        <MobileFilterSheet
          isOpen={isMobileFiltersOpen}
          onClose={() => setIsMobileFiltersOpen(false)}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          selectedStyle={selectedStyle}
          onSelectStyle={(st) => setSelectedStyle(st)}
        />

        <div className="mt-16">
          <Newsletter />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ShopContent />
    </Suspense>
  );
}
