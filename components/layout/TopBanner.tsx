"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "@/components/ui/icons";

export function TopBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside aria-label="Announcement" className="relative bg-black text-white py-2.5 px-4 text-xs md:text-sm font-normal">
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center pr-6">
        <p>
          Sign up and get 20% off to your first order.{" "}
          <Link
            href="#"
            className="font-medium underline underline-offset-4 hover:text-neutral-300 transition-colors inline-block ml-1"
          >
            Sign Up Now
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </aside>
  );
}
