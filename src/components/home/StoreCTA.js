import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
} from "lucide-react";

import { getMapsLink, getWhatsAppLink } from "@/lib/constants";

export default function StoreCTA() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] px-6 py-24 lg:px-8 lg:py-32">

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] border border-[#c59d5f]/20 bg-[#0d0d0d]/80 px-6 py-20 text-center shadow-2xl backdrop-blur-xl sm:px-16 sm:py-24">

        {/* Ambient Gold Glow Inside the Box */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[120px]" />
        
        {/* Subtle Technical Grid Overlay */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="relative z-10">

          {/* Subtitle with Gold Accents */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Visit Our Store
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c59d5f]/80" />
          </div>

          {/* Bold Brutalist Heading */}
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Your Next Goal <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Starts Here.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Visit Guddu Food Supplement House in Jatavpuri for authentic products, or contact us directly for current availability and pricing.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            {/* WhatsApp - Tinted Green Glass */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#25D366]/20 bg-[#25D366]/10 px-8 text-sm font-bold text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
            >
              <MessageCircle size={18} strokeWidth={2.5} />
              WhatsApp Us
            </a>

            {/* Maps - Tinted Gold Glass */}
            <a
              href={getMapsLink()}
              target="_blank"
              rel="noreferrer"
              className="group flex h-14 items-center justify-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-8 text-sm font-bold text-[#e8d0a5] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
            >
              <MapPin size={18} strokeWidth={2} />
              Get Directions
              <ArrowUpRight 
                size={18} 
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c59d5f]" 
              />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}