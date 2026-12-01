import { BRANDS } from "@/data/mock-data";

export function BrandRibbon() {
  return (
    <section id="brands" className="bg-black py-8 md:py-11 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-around gap-x-6 sm:gap-x-10 gap-y-5 md:gap-14 text-white">
          {BRANDS.map((brand) => (
            <span
              key={brand.name}
              className="font-integral font-black text-xl sm:text-3xl md:text-4xl tracking-wider text-white/90 hover:text-white transition-opacity select-none"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
