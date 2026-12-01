"use client";

import Link from "next/link";
import { ChevronRight } from "@/components/ui/icons";
import { TopBanner } from "@/components/layout/TopBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Newsletter } from "@/components/layout/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { CartItemList } from "@/components/cart/CartItemList";
import { OrderSummary } from "@/components/cart/OrderSummary";

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        {/* Breadcrumbs (Figma 31:32: Home > Cart) */}
        <nav className="flex items-center gap-2 text-sm text-black/60 mb-6">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-black/40" />
          <span className="text-black font-medium">Cart</span>
        </nav>

        {/* Page Title */}
        <h1 className="font-integral text-3xl sm:text-4xl md:text-[40px] font-black text-black mb-6 md:mb-8">
          Your cart
        </h1>

        {/* 2-Column Layout (Figma 31:32) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Cart Items (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <CartItemList />
          </div>

          {/* Right Column: Order Summary (lg:col-span-5) */}
          <div className="lg:col-span-5 sticky top-28">
            <OrderSummary />
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 md:mt-24">
          <Newsletter />
        </div>
      </main>

      <Footer />
    </div>
  );
}
