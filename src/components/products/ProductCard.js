import Link from "next/link";
import { ArrowUpRight, MessageCircle, Star } from "lucide-react";

import { getWhatsAppLink } from "@/lib/constants";

export default function ProductCard({ product }) {
  if (!product) return null;

  const whatsappMessage = `Hello Guddu Food Supplement House, I want to enquire about ${product.name}. Please share the latest price, pack sizes and availability.`;

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/5 bg-[#0d0d0d] shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-[#c59d5f]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(197,157,95,0.1)]">

      {/* PRODUCT IMAGE SECTION */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block h-[330px] overflow-hidden bg-black/40"
      >
        {/* Ambient Gold Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[90px] transition duration-700 group-hover:bg-[#c59d5f]/25 group-hover:blur-[100px]" />

        {/* Technical Grid Background */}
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] [background-size:45px_45px]" />

        {/* Premium Badge */}
        {product.badge && (
          <span className="absolute left-4 top-4 z-20 rounded-full border border-[#c59d5f]/30 bg-gradient-to-r from-[#c59d5f]/20 to-transparent px-4 py-1.5 text-[9px] font-bold uppercase tracking-[2px] text-[#e8d0a5] backdrop-blur-md">
            {product.badge}
          </span>
        )}

        {/* REAL PRODUCT IMAGE */}
        <div className="relative z-10 flex h-full w-full items-center justify-center p-8">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>

        {/* View Product Corner Button */}
        <span className="absolute bottom-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-black/70 text-gray-400 backdrop-blur-md transition-all duration-300 group-hover:border-[#c59d5f]/50 group-hover:bg-gradient-to-br group-hover:from-[#c59d5f] group-hover:to-[#8c6b36] group-hover:text-black group-hover:shadow-[0_0_20px_rgba(197,157,95,0.3)]">
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </span>
      </Link>

      {/* PRODUCT INFO SECTION */}
      <div className="p-6">

        {/* Category */}
        <p className="text-[9px] font-bold uppercase tracking-[2.5px] text-[#c59d5f]">
          {product.category}
        </p>

        {/* Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-2 line-clamp-1 text-lg font-black tracking-tight text-white transition-colors duration-300 group-hover:text-[#e8d0a5]">
            {product.name}
          </h3>
        </Link>

        {/* Brand */}
        {product.brand && (
          <p className="mt-1 text-xs font-medium text-gray-500">
            {product.brand}
          </p>
        )}

        {/* Rating */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-[#c59d5f]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={14}
                fill="currentColor"
              />
            ))}
          </div>
          <span className="text-xs font-bold text-gray-300">
            {product.rating}
          </span>
          <span className="text-xs font-medium text-gray-600">
            ({product.reviews})
          </span>
        </div>

        {/* PRICE + WHATSAPP */}
        <div className="mt-6 flex items-end justify-between border-t border-white/5 pt-5 relative">
          
          {/* Subtle line gradient overlaying the top border */}
          <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-[#c59d5f] to-transparent transition-all duration-500 group-hover:w-full opacity-50" />

          {/* Price Details */}
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[2px] text-gray-500">
              Starting From
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-black text-white">
                {product.price}
              </span>
              {product.oldPrice && (
                <del className="text-xs font-medium text-gray-600">
                  {product.oldPrice}
                </del>
              )}
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={getWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
          >
            <MessageCircle size={20} strokeWidth={2} />
          </a>

        </div>

      </div>

    </article>
  );
}