"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

import { getWhatsAppLink } from "@/lib/constants";

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[92%] max-w-6xl">
      {/* Floating Pill Container - Copper Glassmorphism */}
      <div className="relative flex h-16 items-center justify-between rounded-full border border-[#cf8c74]/20 bg-[#0d0d0d]/70 px-4 pr-2 shadow-[0_0_20px_rgba(207,140,116,0.05)] backdrop-blur-xl">
        
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 pl-2"
        >
          {/* Copper Gradient Logo Icon */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#e6b9a6] to-[#8b4a36] text-sm font-black text-black shadow-inner transition-transform group-hover:scale-105">
            G
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-black tracking-widest text-white">
              GUDDU<span className="text-[#cf8c74]">.</span>
            </span>
            <span className="text-[9px] font-medium uppercase tracking-wider text-[#cf8c74]/70">
              Supplements
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-5 py-2 text-sm font-medium text-gray-300 transition-all hover:bg-[#cf8c74]/10 hover:text-[#e6b9a6]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA - Hollow Copper Style */}
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full border border-[#cf8c74]/50 bg-black/50 px-5 py-2.5 text-sm font-bold text-[#e6b9a6] backdrop-blur-md transition-all hover:bg-[#cf8c74]/10 md:flex"
        >
          <MessageSquare size={16} />
          <span>WhatsApp</span>
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="mr-1 grid h-10 w-10 place-items-center rounded-full bg-[#cf8c74]/10 text-[#e6b9a6] border border-[#cf8c74]/20 transition-colors hover:bg-[#cf8c74]/20 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="absolute left-0 top-20 w-full animate-in slide-in-from-top-4 fade-in-20 md:hidden">
          <div className="rounded-3xl border border-[#cf8c74]/20 bg-[#0d0d0d]/95 p-4 shadow-[0_20px_40px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
            <nav className="flex flex-col space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-2xl px-4 py-4 text-sm font-semibold text-gray-300 transition-colors hover:bg-[#cf8c74]/10 hover:text-[#e6b9a6]"
                >
                  {link.name}
                  <ArrowUpRight 
                    size={18} 
                    className="text-gray-600 transition-colors group-hover:text-[#cf8c74]" 
                  />
                </Link>
              ))}
            </nav>

            <div className="mt-4 border-t border-[#cf8c74]/20 pt-4">
              {/* Mobile CTA - Solid Copper Style */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#e6b9a6] to-[#cf8c74] text-sm font-black text-black shadow-[0_0_20px_rgba(207,140,116,0.2)] transition-all hover:scale-[1.02]"
              >
                <MessageSquare size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}