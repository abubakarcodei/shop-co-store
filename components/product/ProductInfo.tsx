"use client";

import { useState } from "react";
import { Star, Minus, Plus, Check } from "@/components/ui/icons";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/use-cart-store";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const addItem = useCartStore((state) => state.addItem);

  const colors = product.colors && product.colors.length > 0
    ? product.colors
    : ["#4F583E", "#314F4A", "#31344F"];

  const sizes = product.sizes && product.sizes.length > 0
    ? product.sizes
    : ["Small", "Medium", "Large", "X-Large"];

  const [selectedColor, setSelectedColor] = useState<string>(colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>("Large");
  const [quantity, setQuantity] = useState<number>(1);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <div className="flex flex-col space-y-4 md:space-y-5">
      {/* Product Title (Integral CF bold / uppercase) */}
      <h1 className="font-integral text-2xl sm:text-3xl md:text-[40px] font-black leading-tight text-black">
        {product.name}
      </h1>

      {/* Rating Stars & Score */}
      <div className="flex items-center gap-2">
        <div className="flex items-center text-[#FFC633]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < Math.floor(product.rating)
                  ? "fill-current"
                  : i < product.rating
                  ? "fill-current opacity-60"
                  : "text-neutral-300"
              }`}
            />
          ))}
        </div>
        <span className="text-black/60 text-sm md:text-base">
          <span className="text-black font-semibold">{product.rating}</span>/5
        </span>
      </div>

      {/* Price & Discounts */}
      <div className="flex items-center gap-3 pt-1">
        <span className="font-bold text-2xl sm:text-3xl text-black">
          ${product.price}
        </span>

        {product.originalPrice && (
          <span className="font-bold text-2xl sm:text-3xl text-black/30 line-through">
            ${product.originalPrice}
          </span>
        )}

        {product.discountPercentage && (
          <span className="bg-[#FFEBEB] text-[#FF3333] text-xs sm:text-sm font-semibold px-3.5 py-1 rounded-full">
            -{product.discountPercentage}%
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-black/60 text-sm md:text-base leading-relaxed pt-1 pb-1">
        {product.description}
      </p>

      {/* Divider 1 (Figma 4:99 / 37:69) */}
      <hr className="border-0 border-t border-black/10 my-1 w-full" />

      {/* Color Selection */}
      <div className="space-y-3">
        <span className="block text-sm text-black/60">Select Colors</span>
        <div className="flex items-center gap-3">
          {colors.map((hex) => {
            const isSelected = selectedColor === hex;
            return (
              <button
                key={hex}
                type="button"
                onClick={() => setSelectedColor(hex)}
                style={{ backgroundColor: hex }}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                  hex === "#FFFFFF" ? "border border-black/20" : ""
                }`}
                aria-label={`Color swatch ${hex}`}
              >
                {isSelected && (
                  <Check
                    className={`w-4 h-4 ${
                      hex === "#FFFFFF" ? "text-black" : "text-white"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider 2 (Figma 4:110 / 37:78) */}
      <hr className="border-0 border-t border-black/10 my-1 w-full" />

      {/* Size Selection */}
      <div className="space-y-3">
        <span className="block text-sm text-black/60">Choose Size</span>
        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          {sizes.map((sz) => {
            const isSelected = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-black text-white"
                    : "bg-[#F0F0F0] text-black/60 hover:text-black hover:bg-neutral-200"
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider 3 (Figma 4:123 / 37:98) */}
      <hr className="border-0 border-t border-black/10 my-1 w-full" />

      {/* Quantity & Add to Cart Controls */}
      <div className="flex items-center gap-3 sm:gap-4 pt-1">
        {/* Stepper */}
        <div className="bg-[#F0F0F0] rounded-full px-4 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between gap-6 sm:gap-8 flex-shrink-0">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="text-black hover:opacity-70 transition active:scale-90"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-semibold text-base text-black">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="text-black hover:opacity-70 transition active:scale-90"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`flex-1 bg-black text-white py-3 sm:py-3.5 px-8 rounded-full font-medium text-sm sm:text-base hover:bg-neutral-800 transition active:scale-98 shadow-sm flex items-center justify-center gap-2 ${
            addedAnimation ? "bg-emerald-700 hover:bg-emerald-700" : ""
          }`}
        >
          {addedAnimation ? (
            <>
              <Check className="w-5 h-5 text-white" />
              <span>Added to Cart!</span>
            </>
          ) : (
            <span>Add to Cart</span>
          )}
        </button>
      </div>
    </div>
  );
}
