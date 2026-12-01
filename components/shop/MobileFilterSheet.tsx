"use client";

import { X } from "@/components/ui/icons";
import { FilterSidebar } from "./FilterSidebar";

interface MobileFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  selectedStyle?: string;
  onSelectStyle?: (style: string) => void;
}

export function MobileFilterSheet({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  selectedStyle,
  onSelectStyle,
}: MobileFilterSheetProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-up Bottom Sheet (Figma 38:679) */}
      <div className="fixed inset-x-0 bottom-0 max-h-[90vh] bg-white rounded-t-[28px] shadow-2xl flex flex-col animate-in slide-in-from-bottom duration-300 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <h3 className="font-bold text-2xl text-black">Filters</h3>
          <button
            onClick={onClose}
            className="p-1.5 text-black/60 hover:text-black transition-colors rounded-full"
            aria-label="Close filters"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Filter Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <FilterSidebar
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            selectedStyle={selectedStyle}
            onSelectStyle={onSelectStyle}
            onApplyFilters={onClose}
          />
        </div>
      </div>
    </div>
  );
}
