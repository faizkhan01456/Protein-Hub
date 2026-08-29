import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

export default function FeaturedProducts() {
  const featured = products.slice(0, 3);

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-24 lg:py-32">
      
      {/* Background Ambient Glow (Pure Gold/Bronze) */}
      <div className="absolute left-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/3 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          
          <div className="relative z-10">
            {/* Styled Subtitle */}
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
                Featured Collection
              </p>
            </div>

            {/* Styled Headline */}
            <h2 className="text-5xl font-black uppercase tracking-tighter text-white sm:text-6xl">
              Popular{" "}
              {/* Pure Gold/Bronze Gradient */}
              <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
                Picks.
              </span>
            </h2>
          </div>

          {/* Styled CTA Link */}
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-6 py-3 text-xs font-bold text-gray-300 backdrop-blur-md transition-all duration-300 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
          >
            Explore All
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#c59d5f]"
            />
          </Link>

        </div>

        {/* Products Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {featured.map((product) => (
            <div 
              key={product.id} 
              className="relative transition-all duration-500 hover:-translate-y-2"
            >
              {/* Gold glow effect behind the card */}
              <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-b from-[#c59d5f]/15 to-transparent opacity-0 blur-xl transition-opacity duration-500 hover:opacity-100" />
              
              <ProductCard product={product} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}