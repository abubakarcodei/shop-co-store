"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronRight, ChevronUp, Check } from "@/components/ui/icons";

interface FilterSidebarProps {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  selectedStyle?: string;
  onSelectStyle?: (style: string) => void;
  onApplyFilters?: () => void;
}

export const FILTER_CATEGORIES = [
  { id: "t-shirts", label: "T-shirts" },
  { id: "shorts", label: "Shorts" },
  { id: "shirts", label: "Shirts" },
  { id: "hoodie", label: "Hoodie" },
  { id: "jeans", label: "Jeans" },
];

export const FILTER_COLORS = [
  { name: "Green", hex: "#00C12B" },
  { name: "Red", hex: "#F50606" },
  { name: "Yellow", hex: "#F5DD06" },
  { name: "Orange", hex: "#F57906" },
  { name: "Cyan", hex: "#06CAF5" },
  { name: "Blue", hex: "#063AF5" },
  { name: "Purple", hex: "#7D06F5" },
  { name: "Pink", hex: "#F506A4" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#000000" },
];

export const FILTER_SIZES = [
  "XX-Small",
  "X-Small",
  "Small",
  "Medium",
  "Large",
  "X-Large",
  "XX-Large",
  "3X-Large",
  "4X-Large",
];

export const FILTER_STYLES = [
  { id: "casual", label: "Casual" },
  { id: "formal", label: "Formal" },
  { id: "party", label: "Party" },
  { id: "gym", label: "Gym" },
];

export function FilterSidebar({
  selectedCategory,
  onSelectCategory,
  selectedStyle,
  onSelectStyle,
  onApplyFilters,
}: FilterSidebarProps) {
  const [price, setPrice] = useState<number>(200);
  const [activeColors, setActiveColors] = useState<string[]>(["#06CAF5"]);
  const [activeSizes, setActiveSizes] = useState<string[]>(["Large"]);

  const toggleColor = (hex: string) => {
    setActiveColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const toggleSize = (size: string) => {
    setActiveSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  return (
    <aside className="w-full bg-white rounded-[20px] border border-black/10 p-5 md:p-6 space-y-6">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-5 border-b border-black/10">
        <h3 className="font-bold text-xl text-black">Filters</h3>
        <SlidersHorizontal className="w-5 h-5 text-black/40 rotate-90" />
      </div>

      {/* Categories List */}
      <div className="space-y-3 pb-6 border-b border-black/10">
        {FILTER_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory?.(cat.id)}
            className={`w-full flex items-center justify-between py-1 text-base transition-colors ${
              selectedCategory === cat.id
                ? "text-black font-semibold"
                : "text-black/60 hover:text-black"
            }`}
          >
            <span>{cat.label}</span>
            <ChevronRight className="w-4 h-4 text-black/40" />
          </button>
        ))}
      </div>

      {/* Price Slider Section */}
      <div className="space-y-4 pb-6 border-b border-black/10">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-lg text-black">Price</h4>
          <ChevronUp className="w-4 h-4 text-black" />
        </div>

        <div className="space-y-2">
          <input
            type="range"
            min="50"
            max="200"
            step="5"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <div className="flex justify-between text-sm font-medium text-black">
            <span>$50</span>
            <span className="font-bold">${price}</span>
            <span>$200</span>
          </div>
        </div>
      </div>

      {/* Colors Section */}
      <div className="space-y-4 pb-6 border-b border-black/10">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-lg text-black">Colors</h4>
          <ChevronUp className="w-4 h-4 text-black" />
        </div>

        <div className="grid grid-cols-5 gap-3.5">
          {FILTER_COLORS.map((c) => {
            const isSelected = activeColors.includes(c.hex);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c.hex)}
                style={{ backgroundColor: c.hex }}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  c.hex === "#FFFFFF" ? "border border-black/20" : ""
                } hover:scale-110`}
                aria-label={`Color ${c.name}`}
              >
                {isSelected && (
                  <Check
                    className={`w-4 h-4 ${
                      c.hex === "#FFFFFF" || c.hex === "#F5DD06"
                        ? "text-black"
                        : "text-white"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Section */}
      <div className="space-y-4 pb-6 border-b border-black/10">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-lg text-black">Size</h4>
          <ChevronUp className="w-4 h-4 text-black" />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_SIZES.map((sz) => {
            const isSelected = activeSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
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

      {/* Dress Style Section */}
      <div className="space-y-3 pb-6 border-b border-black/10">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-lg text-black">Dress Style</h4>
          <ChevronUp className="w-4 h-4 text-black" />
        </div>

        {FILTER_STYLES.map((style) => (
          <button
            key={style.id}
            type="button"
            onClick={() => onSelectStyle?.(style.id)}
            className={`w-full flex items-center justify-between py-1 text-base transition-colors ${
              selectedStyle === style.id
                ? "text-black font-semibold"
                : "text-black/60 hover:text-black"
            }`}
          >
            <span>{style.label}</span>
            <ChevronRight className="w-4 h-4 text-black/40" />
          </button>
        ))}
      </div>

      {/* Apply Filter CTA */}
      <button
        type="button"
        onClick={onApplyFilters}
        className="w-full bg-black text-white py-3.5 rounded-full font-medium text-sm hover:bg-neutral-800 transition shadow-sm active:scale-98"
      >
        Apply Filter
      </button>
    </aside>
  );
}
