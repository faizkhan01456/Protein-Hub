"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { products } from "@/data/products";
import ProductGrid from "@/components/products/ProductGrid";
import ProductSearch from "@/components/products/ProductSearch";
import ProductFilter from "@/components/products/ProductFilter";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        !category ||
        product.category.toLowerCase() === category.toLowerCase();

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        product.name.toLowerCase().includes(searchText) ||
        product.brand.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">

      {/* Ambient Top Glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#c59d5f]/10 blur-[150px]" />

      {/* Header Section */}
      <section className="relative border-b border-[#c59d5f]/10 pt-24 pb-16 lg:pt-32 lg:pb-24">
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500 transition-colors hover:text-[#e8d0a5]"
          >
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="mt-10 flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Supplement Collection
            </p>
          </div>

          <h1 className="mt-4 text-5xl font-black uppercase tracking-tighter text-white sm:text-6xl lg:text-7xl">
            Shop <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Supplements.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Explore premium protein, mass gainers, creatine, pre-workouts, vitamins, and authentic fitness nutrition for your goals.
          </p>

        </div>

      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        {/* Unified Control Bar (Filter + Search) */}
        <div className="flex flex-col-reverse gap-6 rounded-[2rem] border border-[#c59d5f]/10 bg-[#0d0d0d]/80 p-4 shadow-xl backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          
          <div className="w-full overflow-hidden lg:w-auto">
            <ProductFilter
              categories={categories}
              selected={category}
              onChange={setCategory}
            />
          </div>

          <div className="w-full shrink-0 lg:w-80">
            <ProductSearch
              value={search}
              onChange={setSearch}
            />
          </div>

        </div>

        {/* Results Metadata & Grid */}
        <div className="mt-12">

          <div className="mb-8 flex items-center justify-between border-b border-white/5 pb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
              Showing{" "}
              <span className="text-sm font-black text-[#c59d5f]">
                {filteredProducts.length}
              </span>{" "}
              Products
            </p>
          </div>

          <ProductGrid products={filteredProducts} />

        </div>

      </section>

    </main>
  );
}