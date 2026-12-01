"use client";

import { useState } from "react";
import { Tag, ArrowRight, Check, X } from "@/components/ui/icons";
import { useCartStore } from "@/store/use-cart-store";

export function OrderSummary() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getSubtotal());

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [appliedPromo, setAppliedPromo] = useState<string>("");
  const [promoMessage, setPromoMessage] = useState<string>("");
  const [promoError, setPromoError] = useState<string>("");
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const discountAmount = Math.round(subtotal * discountPercent);
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal > 0 ? subtotal - discountAmount + deliveryFee : 0;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    const code = promoCode.trim().toUpperCase();
    if (!code) return;

    if (code === "SHOP30" || code === "SALE30") {
      setDiscountPercent(0.3);
      setAppliedPromo(code);
      setPromoMessage("30% discount applied!");
      setPromoCode("");
    } else if (code === "SHOP20" || code === "NEW20") {
      setDiscountPercent(0.2);
      setAppliedPromo(code);
      setPromoMessage("20% discount applied!");
      setPromoCode("");
    } else {
      setPromoError("Invalid code. Try SHOP20 or SHOP30");
    }
  };

  const handleRemovePromo = () => {
    setDiscountPercent(0);
    setAppliedPromo("");
    setPromoMessage("");
    setPromoError("");
  };

  return (
    <div className="bg-white rounded-[20px] border border-black/10 p-5 md:p-6 space-y-5">
      <h3 className="font-bold text-xl md:text-2xl text-black">Order Summary</h3>

      {/* Numerical Breakdown */}
      <div className="space-y-5 text-base md:text-lg">
        <div className="space-y-4 md:space-y-5">
          <div className="flex justify-between text-black/60">
            <span>Subtotal</span>
            <span className="font-bold text-black">${subtotal}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between text-black/60">
              <span>Discount (-{Math.round(discountPercent * 100)}%)</span>
              <span className="font-bold text-[#FF3333]">-${discountAmount}</span>
            </div>
          )}

          <div className="flex justify-between text-black/60">
            <span>Delivery Fee</span>
            <span className="font-bold text-black">${deliveryFee}</span>
          </div>
        </div>

        <hr className="border-0 border-t border-black/10 my-0 w-full" />

        <div className="flex justify-between items-center">
          <span className="text-lg md:text-xl text-black font-normal">Total</span>
          <span className="font-bold text-2xl text-black">${total}</span>
        </div>
      </div>

      {/* Promo Code Input (Figma 31:32) */}
      <form onSubmit={handleApplyPromo} className="flex gap-2.5 pt-1">
        <div className="relative flex-1">
          <Tag className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Add promo code"
            className="w-full bg-[#F0F0F0] text-black text-sm rounded-full pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10 placeholder:text-black/40 transition"
          />
        </div>
        <button
          type="submit"
          className="bg-black text-white px-5 sm:px-7 py-3 rounded-full font-medium text-sm hover:bg-neutral-800 transition active:scale-95 whitespace-nowrap"
        >
          Apply
        </button>
      </form>

      {appliedPromo ? (
        <div className="flex items-center justify-between bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-xl px-4 py-2.5 text-xs font-medium -mt-2">
          <div className="flex items-center gap-1.5">
            <span className="font-bold uppercase tracking-wider">{appliedPromo}</span>
            <span>•</span>
            <span>{promoMessage}</span>
          </div>
          <button
            type="button"
            onClick={handleRemovePromo}
            className="p-1 hover:bg-emerald-100 rounded-md text-emerald-800 transition-colors"
            aria-label="Remove promo code"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : promoError ? (
        <div className="text-xs text-[#FF3333] font-medium -mt-2">
          {promoError}
        </div>
      ) : (
        <div className="text-xs text-black/40 -mt-2">
          Tip: Use code <button type="button" onClick={() => setPromoCode("SHOP20")} className="font-semibold text-black hover:underline">SHOP20</button> for 20% off or <button type="button" onClick={() => setPromoCode("SHOP30")} className="font-semibold text-black hover:underline">SHOP30</button> for 30% off
        </div>
      )}

      {/* Go to Checkout CTA */}
      <button
        type="button"
        disabled={items.length === 0}
        onClick={() => setIsCheckoutModalOpen(true)}
        className="w-full bg-black text-white py-4 rounded-full font-medium text-base hover:bg-neutral-800 disabled:opacity-40 disabled:hover:bg-black transition flex items-center justify-center gap-2 shadow-sm active:scale-98"
      >
        <span>Go to Checkout</span>
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* Interactive Checkout Modal */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 space-y-5 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>

            <h4 className="font-integral text-2xl font-bold text-black">ORDER CONFIRMED</h4>

            <p className="text-sm text-black/60">
              Thank you for shopping with SHOP.CO! Your order has been placed successfully for a total of{" "}
              <span className="font-bold text-black">${total}</span>.
            </p>

            <div className="bg-[#F0F0F0] rounded-2xl p-4 text-xs space-y-1 text-left text-black/70">
              <p>Tracking Number: <span className="font-bold text-black">TRK-8492014</span></p>
              <p>Estimated Delivery: <span className="font-bold text-black">3 - 5 Business Days</span></p>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckoutModalOpen(false)}
              className="w-full bg-black text-white py-3.5 rounded-full font-medium text-sm hover:bg-neutral-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
