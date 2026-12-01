"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0] || "/images/pdp_main.png");

  // Fallback thumbnails if less than 3 provided
  const thumbnails = images.length > 0 ? images : ["/images/pdp_main.png"];

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3.5 md:gap-4 w-full">
      {/* Thumbnails (Vertical on desktop, horizontal on mobile) */}
      <div className="flex md:flex-col gap-3 md:gap-3.5 w-full md:w-[152px] flex-none">
        {thumbnails.slice(0, 3).map((thumb, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSelectedImage(thumb)}
            className={`relative flex-1 md:flex-none w-full h-[106px] sm:h-[130px] md:h-[167px] rounded-[16px] md:rounded-[20px] bg-[#F0EEED] overflow-hidden transition-all p-2 flex items-center justify-center ${
              selectedImage === thumb
                ? "ring-2 ring-black border-transparent"
                : "border border-transparent hover:border-black/20"
            }`}
            aria-label={`Select product image ${idx + 1}`}
          >
            <Image
              src={thumb}
              alt={`${name} thumbnail ${idx + 1}`}
              fill
              className="object-contain p-2"
              sizes="152px"
            />
          </button>
        ))}
      </div>

      {/* Main Showcase Image (Figma 1:2: 444px x 530px container, mobile 37:47: 358px x 290px) */}
      <div className="relative w-full h-[290px] sm:h-[400px] md:h-[530px] rounded-[20px] bg-[#F0EEED] overflow-hidden flex items-center justify-center p-6 md:p-8 flex-none md:flex-1">
        <Image
          src={selectedImage}
          alt={name}
          fill
          priority
          className="object-contain p-4 md:p-6 transition-all duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}
