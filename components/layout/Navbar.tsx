"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, ChevronDown } from "@/components/ui/icons";
import { useCartStore } from "@/store/use-cart-store";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const setMobileMenuOpen = useCartStore((state) => state.setMobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-18 md:h-24 flex items-center justify-between gap-4 md:gap-8">
        {/* Mobile Hamburger & Brand */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1.5 -ml-1.5 text-black hover:opacity-70 transition-opacity"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <Link href="/" className="font-integral text-2xl md:text-3xl tracking-tight font-black">
            SHOP.CO
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-base font-normal text-black/80">
          <div className="relative group flex items-center gap-1 hover:text-black cursor-pointer py-2">
            <Link href="/shop" className="hover:text-black">Shop</Link>
            <ChevronDown className="w-4 h-4 text-black/60 group-hover:text-black transition-transform group-hover:rotate-180" />
            <div className="absolute top-full left-0 hidden group-hover:block w-48 bg-white shadow-xl rounded-xl border border-black/5 p-2 z-50">
              <Link href="/shop?category=t-shirts" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">T-Shirts</Link>
              <Link href="/shop?category=shirts" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">Shirts</Link>
              <Link href="/shop?category=jeans" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">Jeans</Link>
              <Link href="/shop?category=shorts" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">Shorts</Link>
              <div className="border-t border-black/5 my-1" />
              <Link href="/shop?style=casual" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">Casual Wear</Link>
              <Link href="/shop?style=formal" className="block px-4 py-2 hover:bg-neutral-50 rounded-lg text-sm">Formal Wear</Link>
            </div>
          </div>
          <Link href="/shop?onSale=true" className="hover:text-black transition-colors">On Sale</Link>
          <Link href="/shop" className="hover:text-black transition-colors">New Arrivals</Link>
          <Link href="/shop" className="hover:text-black transition-colors">Brands</Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden sm:flex flex-1 max-w-xl relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full bg-[#F0F0F0] text-black text-sm rounded-full pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10 placeholder:text-black/40 transition-all"
          />
        </div>

        {/* Actions (Search icon mobile, Cart, Profile) */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            className="sm:hidden p-1.5 text-black hover:opacity-70 transition-opacity"
            aria-label="Search"
          >
            <Search className="w-6 h-6" />
          </button>

          <Link
            href="/cart"
            className="p-1.5 text-black hover:opacity-70 transition-opacity"
            aria-label="View shopping cart"
          >
            <ShoppingCart className="w-6 h-6" />
          </Link>

          <button
            type="button"
            className="p-1.5 text-black hover:opacity-70 transition-opacity"
            aria-label="User account"
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>

      <MobileMenu />
    </header>
  );
}
