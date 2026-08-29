import Link from "next/link";
import {
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import {
  STORE,
  getMapsLink,
  getWhatsAppLink,
} from "@/lib/constants";

function InstagramIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#c59d5f]/20 bg-[#0a0a0a]">
      
      {/* Subtle Top Edge Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[200px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              {/* Gold Gradient Logo */}
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#e8d0a5] to-[#8c6b36] text-lg font-black text-black shadow-inner transition-transform duration-300 group-hover:scale-105">
                G
              </span>

              <div>
                <div className="text-sm font-black tracking-widest text-white">
                  GUDDU<span className="text-[#c59d5f]">.</span>
                </div>
                <div className="text-[8px] font-bold uppercase tracking-[3px] text-[#c59d5f]/80">
                  Food Supplements
                </div>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-gray-400">
              Your premium destination for authentic fitness nutrition and supplements in Jatavpuri, Firozabad.
            </p>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-3">
              {/* Instagram */}
              <a
                href={STORE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:scale-105 hover:border-[#c59d5f]/50 hover:bg-[#c59d5f]/10 hover:text-[#e8d0a5]"
              >
                <InstagramIcon />
              </a>

              {/* WhatsApp */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:scale-105 hover:border-[#25D366]/40 hover:bg-[#25D366]/10 hover:text-[#25D366]"
              >
                <MessageCircle size={18} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Navigation
            </h3>

            <div className="mt-6 space-y-3">
              {['Home', 'Products', 'About', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="block w-fit text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-[#e8d0a5]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Categories
            </h3>

            <div className="mt-6 space-y-3">
              {['Whey Protein', 'Mass Gainer', 'Creatine', 'Pre-Workout', 'Vitamins'].map((cat) => (
                <Link
                  key={cat}
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  className="block w-fit text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-[#e8d0a5]"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Visit Store
            </h3>

            <div className="mt-6 space-y-4">
              {/* Address */}
              <a
                href={getMapsLink()}
                target="_blank"
                rel="noreferrer"
                className="group flex gap-3 text-sm leading-relaxed text-gray-400 transition-colors duration-300 hover:text-white"
              >
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#c59d5f] transition-transform duration-300 group-hover:-translate-y-1"
                />
                <span>{STORE.address}</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:+91${STORE.phone}`}
                className="group flex items-center gap-3 text-sm text-gray-400 transition-colors duration-300 hover:text-white"
              >
                <Phone
                  size={18}
                  className="text-[#c59d5f] transition-transform duration-300 group-hover:scale-110"
                />
                <span>+91 {STORE.phone}</span>
              </a>

              {/* Timing */}
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]"></span>
                </span>
                {STORE.hours}
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-[11px] font-medium tracking-wide text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STORE.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Jatavpuri <span className="text-[#c59d5f]">•</span> Firozabad <span className="text-[#c59d5f]">•</span> Uttar Pradesh
          </p>
        </div>

      </div>
    </footer>
  );
}