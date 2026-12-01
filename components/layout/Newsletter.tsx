"use client";

import { useState, FormEvent } from "react";
import { Mail, Check } from "@/components/ui/icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail("");
      }, 4000);
    }
  };

  return (
    <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 -mb-24 md:-mb-28">
      <div className="bg-black text-white rounded-[20px] px-6 md:px-16 py-9 md:py-11 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Headline */}
          <div className="lg:col-span-7">
            <h3 className="font-integral text-3xl sm:text-4xl md:text-[40px] font-black leading-tight">
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </h3>
          </div>

          {/* Form */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 max-w-md ml-auto">
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-white text-black text-sm rounded-full pl-12 pr-4 py-3.5 outline-none placeholder:text-black/40 focus:ring-2 focus:ring-white/20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black font-medium text-sm py-3.5 rounded-full hover:bg-neutral-100 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {isSubscribed ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Subscribed successfully!</span>
                  </>
                ) : (
                  "Subscribe to Newsletter"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
