import Link from "next/link";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/ui/ProductCard";

interface ProductSectionProps {
  id?: string;
  title: string;
  products: Product[];
  viewAllHref?: string;
  showDivider?: boolean;
  showViewAll?: boolean;
}

export function ProductSection({
  id,
  title,
  products,
  viewAllHref = "/shop",
  showDivider = false,
  showViewAll = true,
}: ProductSectionProps) {
  return (
    <section id={id} className="pt-10 md:pt-16 pb-10 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="font-integral text-3xl sm:text-4xl md:text-5xl font-black text-center text-black mb-8 md:mb-14">
          {title}
        </h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        {showViewAll && (
          <div className="mt-8 md:mt-10 text-center">
            <Link
              href={viewAllHref}
              className="inline-block w-full sm:w-auto px-16 py-3.5 rounded-full border border-black/10 hover:border-black font-medium text-sm md:text-base text-black hover:bg-black hover:text-white transition-all duration-200"
            >
              View All
            </Link>
          </div>
        )}

        {showDivider && (
          <hr className="mt-10 md:mt-16 border-0 border-t border-black/10" />
        )}
      </div>
    </section>
  );
}
