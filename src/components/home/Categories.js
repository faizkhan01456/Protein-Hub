import Link from "next/link";
import {
  ArrowUpRight,
  Dumbbell,
  Flame,
  Pill,
  Sparkles,
  Zap,
  Activity,
} from "lucide-react";

import { categories } from "@/data/categories";

const icons = {
  protein: Dumbbell,
  gainer: Activity,
  creatine: Sparkles,
  preworkout: Flame,
  vitamins: Pill,
  recovery: Zap,
};

export default function Categories() {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] -translate-y-1/4 translate-x-1/4 rounded-full bg-[#cf8c74]/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#cf8c74]/80" />
              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#cf8c74]">
                Shop By Category
              </p>
            </div>

            <h2 className="text-5xl font-black uppercase tracking-tighter text-white sm:text-6xl">
              Find Your{" "}
              <span className="bg-gradient-to-r from-[#e6b9a6] via-[#cf8c74] to-[#8b4a36] bg-clip-text text-transparent drop-shadow-sm">
                Fuel.
              </span>
            </h2>
          </div>

          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-[#cf8c74]/30 bg-black/40 px-6 py-3 text-xs font-bold text-gray-300 backdrop-blur-md transition-all duration-300 hover:border-[#cf8c74]/60 hover:bg-[#cf8c74]/10 hover:text-white"
          >
            View All Products
            <ArrowUpRight 
              size={16} 
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#cf8c74]" 
            />
          </Link>

        </div>

        {/* Categories Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {categories.map((category) => {
            const Icon = icons[category.icon] || Dumbbell;

            return (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group relative overflow-hidden rounded-[2rem] border border-[#cf8c74]/10 bg-[#0d0d0d]/60 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#cf8c74]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(207,140,116,0.08)]"
              >
                
                {/* Copper Hover Glow Effect Inside Card */}
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#cf8c74]/20 to-transparent blur-[40px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  
                  <div className="flex items-start justify-between">
                    
                    {/* Icon Box */}
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#cf8c74]/20 bg-gradient-to-br from-[#cf8c74]/10 to-transparent text-[#cf8c74] transition-all duration-500 group-hover:scale-110 group-hover:border-[#cf8c74]/50 group-hover:text-[#e6b9a6]">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>

                    {/* Corner Arrow */}
                    <div className="rounded-full bg-white/5 p-2 transition-colors duration-300 group-hover:bg-[#cf8c74]/10">
                      <ArrowUpRight
                        size={18}
                        className="text-gray-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e6b9a6]"
                      />
                    </div>

                  </div>

                  {/* Text Content */}
                  <h3 className="mt-8 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#e6b9a6]">
                    {category.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-500 transition-colors duration-300 group-hover:text-gray-400">
                    {category.description}
                  </p>

                </div>

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}