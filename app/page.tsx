import { TopBanner } from "@/components/layout/TopBanner";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandRibbon } from "@/components/home/BrandRibbon";
import { ProductSection } from "@/components/home/ProductSection";
import { DressStyleSection } from "@/components/home/DressStyleSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { Newsletter } from "@/components/layout/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { NEW_ARRIVALS, TOP_SELLING } from "@/data/mock-data";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Promotion Announcement */}
      <TopBanner />

      {/* Main Navigation Bar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Brand Logos Ribbon */}
        <BrandRibbon />

        {/* New Arrivals Product Grid */}
        <ProductSection
          id="new-arrivals"
          title="NEW ARRIVALS"
          products={NEW_ARRIVALS}
          showDivider={false}
        />

        {/* Section Divider (Figma 22:495 / 35:890) */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <hr className="border-0 border-t border-black/10 my-0" />
        </div>

        {/* Top Selling Product Grid */}
        <ProductSection
          id="top-selling"
          title="top selling"
          products={TOP_SELLING}
          showDivider={false}
        />

        {/* Browse by Dress Style Bento Box */}
        <DressStyleSection />

        {/* Customer Reviews & Testimonials Carousel */}
        <TestimonialsSection />

        {/* Floating Newsletter Subscription Card */}
        <Newsletter />
      </main>

      {/* Multi-column Footer */}
      <Footer />
    </div>
  );
}
