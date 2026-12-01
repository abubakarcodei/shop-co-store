import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/icons";
import { TopBanner } from "@/components/layout/TopBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Newsletter } from "@/components/layout/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductSection } from "@/components/home/ProductSection";
import { ALL_PRODUCTS, RELATED_PRODUCTS } from "@/data/mock-data";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;

  // Find matching product or fallback to the main star product
  const product =
    ALL_PRODUCTS.find((p) => p.id === id || p.slug === id) ||
    ALL_PRODUCTS[0];

  if (!product) {
    notFound();
  }

  const galleryImages =
    product.thumbnails && product.thumbnails.length > 0
      ? product.thumbnails
      : [product.image];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        {/* Breadcrumbs (Figma 1:2: Home > Shop > Men > T-shirts) */}
        <nav className="flex items-center gap-2 text-sm text-black/60 mb-6 md:mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-black/40 flex-shrink-0" />
          <Link href="/shop" className="hover:text-black transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-4 h-4 text-black/40 flex-shrink-0" />
          <Link href="/shop?category=men" className="hover:text-black transition-colors">
            Men
          </Link>
          <ChevronRight className="w-4 h-4 text-black/40 flex-shrink-0" />
          <span className="text-black font-medium">T-shirts</span>
        </nav>

        {/* Product Showcase (Desktop 2-column, Mobile stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <ProductGallery images={galleryImages} name={product.name} />
          <ProductInfo product={product} />
        </div>

        {/* Tabs: Product Details, Rating & Reviews (451), FAQs */}
        <ProductTabs details={product.details} faqs={product.faqs} />

        {/* "You might also like" Related Products Section (Figma 1:2) */}
        <div className="mt-12 md:mt-16">
          <ProductSection
            title="You might also like"
            products={RELATED_PRODUCTS}
            showDivider={false}
            showViewAll={false}
          />
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16">
          <Newsletter />
        </div>
      </main>

      <Footer />
    </div>
  );
}
