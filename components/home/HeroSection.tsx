import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative bg-[#F2F0F1] overflow-hidden pt-10 md:pt-16 pb-0">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Description, CTA, Stats */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 z-10 py-4 md:py-8">
            <h1 className="font-integral text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-black leading-tight sm:leading-[1.05] tracking-tight text-black max-w-[315px] sm:max-w-none break-words">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            <p className="text-black/60 text-sm md:text-base leading-relaxed max-w-xl">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of
              style.
            </p>

            <div>
              <Link
                href="/shop"
                className="inline-block w-full sm:w-auto text-center bg-black text-white px-14 py-4 rounded-full font-medium text-base hover:bg-neutral-800 active:scale-95 transition-all shadow-sm"
              >
                Shop Now
              </Link>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
              <div className="border-r border-black/10 pr-4 sm:pr-6">
                <p className="font-bold text-2xl md:text-4xl text-black">200+</p>
                <p className="text-xs md:text-sm text-black/60 mt-1">
                  International Brands
                </p>
              </div>

              <div className="sm:border-r border-black/10 pr-4 sm:pr-6">
                <p className="font-bold text-2xl md:text-4xl text-black">2,000+</p>
                <p className="text-xs md:text-sm text-black/60 mt-1">
                  High-Quality Products
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 flex flex-col items-center sm:items-start">
                <p className="font-bold text-2xl md:text-4xl text-black">30,000+</p>
                <p className="text-xs md:text-sm text-black/60 mt-1">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Star Accents */}
          <div className="lg:col-span-5 relative flex items-end justify-center min-h-[420px] md:min-h-[560px] lg:min-h-[660px]">
            {/* Decorative Vector Stars */}
            <svg
              className="absolute top-6 right-4 md:right-8 w-16 h-16 md:w-24 md:h-24 text-black animate-pulse z-20"
              viewBox="0 0 104 104"
              fill="currentColor"
            >
              <path d="M52 0C52 28.7188 75.2812 52 104 52C75.2812 52 52 75.2812 52 104C52 75.2812 28.7188 52 0 52C28.7188 52 52 28.7188 52 0Z" />
            </svg>

            <svg
              className="absolute top-1/2 left-4 md:left-0 w-10 h-10 md:w-14 md:h-14 text-black animate-pulse z-20"
              viewBox="0 0 104 104"
              fill="currentColor"
            >
              <path d="M52 0C52 28.7188 75.2812 52 104 52C75.2812 52 52 75.2812 52 104C52 75.2812 28.7188 52 0 52C28.7188 52 52 28.7188 52 0Z" />
            </svg>

            {/* Hero Image */}
            <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[620px]">
              <Image
                src="/images/hero_model.png"
                alt="Shop.co Fashion Models"
                fill
                priority
                className="object-contain object-bottom"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
