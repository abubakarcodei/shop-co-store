"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "@/components/ui/icons";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col justify-between">
      {/* Product Image Container */}
      <Link
        href={`/shop/${product.id}`}
        className="relative w-full aspect-square rounded-[20px] bg-[#F0EEED] overflow-hidden flex items-center justify-center p-4 block"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </Link>

      {/* Product Details */}
      <div className="pt-4 space-y-1.5">
        <Link href={`/shop/${product.id}`} className="block">
          <h3 className="font-bold text-base md:text-lg text-black group-hover:text-black/70 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating Stars */}
        <div className="flex items-center gap-1.5 text-xs md:text-sm">
          <div className="flex items-center text-[#FFC633]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-current"
                    : i < product.rating
                    ? "fill-current opacity-60"
                    : "text-neutral-300"
                }`}
              />
            ))}
          </div>
          <span className="text-black/60 font-normal">
            <span className="text-black font-semibold">{product.rating}</span>/5
          </span>
        </div>

        {/* Price & Discounts */}
        <div className="flex items-center gap-2.5 pt-1">
          <span className="font-bold text-xl md:text-2xl text-black">
            ${product.price}
          </span>

          {product.originalPrice && (
            <span className="font-bold text-lg md:text-2xl text-black/40 line-through">
              ${product.originalPrice}
            </span>
          )}

          {product.discountPercentage && (
            <span className="bg-[#FFEBEB] text-[#FF3333] text-xs font-semibold px-3 py-1 rounded-full">
              -{product.discountPercentage}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
