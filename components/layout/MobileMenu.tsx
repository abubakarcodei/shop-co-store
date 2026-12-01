"use client";

import Link from "next/link";
import { X, ChevronRight } from "@/components/ui/icons";
import { useCartStore } from "@/store/use-cart-store";

export function MobileMenu() {
  const isOpen = useCartStore((state) => state.isMobileMenuOpen);
  const setOpen = useCartStore((state) => state.setMobileMenuOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between animate-in slide-in-from-left duration-300">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-black/10">
            <span className="font-integral text-2xl font-black">SHOP.CO</span>
            <button
              onClick={() => setOpen(false)}
              className="p-1 text-black/70 hover:text-black"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-4 text-lg font-medium text-black">
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-2 border-b border-black/5 hover:text-black/60"
            >
              <span>Shop All</span>
              <ChevronRight className="w-5 h-5 text-black/40" />
            </Link>
            <Link
              href="/shop?onSale=true"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-2 border-b border-black/5 hover:text-black/60"
            >
              <span>On Sale</span>
              <span className="text-xs bg-[#FFEBEB] text-[#FF3333] font-bold px-2 py-0.5 rounded-full">-20%</span>
            </Link>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-2 border-b border-black/5 hover:text-black/60"
            >
              <span>New Arrivals</span>
              <ChevronRight className="w-5 h-5 text-black/40" />
            </Link>
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-2 border-b border-black/5 hover:text-black/60"
            >
              <span>My Cart</span>
              <ChevronRight className="w-5 h-5 text-black/40" />
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-black/10 text-sm text-neutral-500">
          <p className="font-medium text-black mb-1">Customer Support</p>
          <p>support@shop.co</p>
          <p className="mt-1">+1 (800) 234-5678</p>
        </div>
      </div>
    </div>
  );
}
