"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus } from "@/components/ui/icons";
import { useCartStore } from "@/store/use-cart-store";

export function CartItemList() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-[20px] border border-black/10 p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center">
          <Trash2 className="w-8 h-8 text-neutral-400" />
        </div>
        <h3 className="font-bold text-xl text-black">Your cart is empty</h3>
        <p className="text-sm text-black/60 max-w-sm">
          Browse our collections and discover the latest styles to complete your wardrobe.
        </p>
        <Link
          href="/shop"
          className="mt-2 inline-block bg-black text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-neutral-800 transition shadow-sm"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] border border-black/10 p-3.5 sm:p-5 md:px-6 md:py-5 flex flex-col gap-4 sm:gap-6">
      {items.map((item, idx) => (
        <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`} className="contents">
          {idx > 0 && <hr className="border-0 border-t border-black/10 my-0 w-full" />}
          <div className="flex gap-3.5 sm:gap-4 md:gap-6 items-center">
            {/* Thumbnail Container (Figma 31:32: 124x124, 39:1045: 99x99) */}
            <Link
              href={`/shop/${item.product.id}`}
              className="relative w-[99px] h-[99px] sm:w-[124px] sm:h-[124px] rounded-[16px] bg-[#F0EEED] overflow-hidden flex items-center justify-center p-2 flex-shrink-0 group"
            >
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                className="object-contain p-2 group-hover:scale-105 transition-transform"
                sizes="(max-width: 640px) 99px, 124px"
              />
            </Link>

            {/* Details & Controls */}
            <div className="flex-1 flex flex-col justify-between py-0.5 min-h-[99px] sm:min-h-[124px]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link
                    href={`/shop/${item.product.id}`}
                    className="font-bold text-base sm:text-lg md:text-xl text-black hover:text-black/70 transition-colors line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs sm:text-sm text-black/60 mt-0.5">
                    Size: <span className="text-black font-medium">{item.selectedSize || "Large"}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-black/60 mt-0.5">
                    Color:{" "}
                    <span className="text-black font-medium">
                      {item.selectedColor === "#FFFFFF"
                        ? "White"
                        : item.selectedColor === "#B83939"
                        ? "Red"
                        : item.selectedColor === "#2B394A"
                        ? "Blue"
                        : "Default"}
                    </span>
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  type="button"
                  onClick={() =>
                    removeItem(item.product.id, item.selectedColor, item.selectedSize)
                  }
                  className="text-[#FF3333] hover:text-[#d32222] p-1.5 transition-colors"
                  aria-label={`Remove ${item.product.name} from cart`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Price & Quantity Stepper */}
              <div className="flex items-center justify-between mt-2 sm:mt-3">
                <span className="font-bold text-xl sm:text-2xl text-black">
                  ${item.product.price}
                </span>

                <div className="bg-[#F0F0F0] rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2.5 flex items-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        Math.max(1, item.quantity - 1),
                        item.selectedColor,
                        item.selectedSize
                      )
                    }
                    className="text-black hover:opacity-60 transition active:scale-90"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-sm sm:text-base text-black">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity + 1,
                        item.selectedColor,
                        item.selectedSize
                      )
                    }
                    className="text-black hover:opacity-60 transition active:scale-90"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
