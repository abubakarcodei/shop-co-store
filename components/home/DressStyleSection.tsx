import Link from "next/link";
import Image from "next/image";
import { DRESS_STYLES } from "@/data/mock-data";

export function DressStyleSection() {
  const casual = DRESS_STYLES[0];
  const formal = DRESS_STYLES[1];
  const party = DRESS_STYLES[2];
  const gym = DRESS_STYLES[3];

  return (
    <section className="py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#F0F0F0] rounded-[20px] md:rounded-[40px] px-6 pt-10 pb-7 md:px-16 md:pt-[70px] md:pb-[76px]">
          {/* Section Title */}
          <h2 className="font-integral text-[32px] leading-[36px] md:text-5xl md:leading-normal font-black text-center text-black mb-7 md:mb-16 max-w-[280px] sm:max-w-none mx-auto">
            BROWSE BY dress STYLE
          </h2>

          {/* Bento Box Layout */}
          <div className="flex flex-col gap-4 md:gap-5">
            {/* Row 1: Casual (36.6%) + Formal (61.6%) */}
            <div className="grid grid-cols-1 md:grid-cols-[407fr_684fr] gap-4 md:gap-5">
              <StyleCard item={casual} />
              <StyleCard item={formal} />
            </div>

            {/* Row 2: Party (61.6%) + Gym (36.6%) */}
            <div className="grid grid-cols-1 md:grid-cols-[684fr_407fr] gap-4 md:gap-5">
              <StyleCard item={party} />
              <StyleCard item={gym} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StyleCard({ item }: { item: (typeof DRESS_STYLES)[0] }) {
  return (
    <Link
      href={item.href}
      className="group relative overflow-hidden rounded-[20px] bg-white h-[190px] md:h-[289px] flex items-start p-6 md:px-9 md:py-[25px] transition-transform duration-300 hover:shadow-md"
    >
      <span className="font-bold text-2xl md:text-4xl text-black z-10 select-none">
        {item.title}
      </span>

      {/* Mobile background (exact Figma 310x190 mobile crop) */}
      <Image
        src={item.mobileImage || item.image}
        alt={`${item.title} dress style`}
        fill
        className="object-cover object-right md:hidden"
        sizes="100vw"
        priority
      />

      {/* Desktop background (exact Figma desktop crop) */}
      <Image
        src={item.image}
        alt={`${item.title} dress style`}
        fill
        className="object-cover object-right md:object-center group-hover:scale-105 transition-transform duration-500 hidden md:block"
        sizes="50vw"
        priority
      />
    </Link>
  );
}
