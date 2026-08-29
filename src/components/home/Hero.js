import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  MessageSquare,
  Star,
  Dumbbell,
  Award,
  Activity
} from "lucide-react";

import { getWhatsAppLink } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] pb-24 pt-32 lg:pb-32 lg:pt-40">
      
      {/* --- BACKGROUND EFFECTS --- */}
      {/* Deep Red/Orange Radial Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cf8c74]/10 blur-[120px]" />
      
      {/* Subtle Technical Grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-20 lg:grid-cols-2 lg:gap-12 lg:items-center">
          
          {/* ================= LEFT: COPY & CTA ================= */}
          <div className="flex flex-col items-start z-10">
            
            {/* Premium Location Badge */}
            <div className="mb-8 flex items-center gap-3 rounded-full border border-[#cf8c74]/30 bg-black/40 p-1.5 pr-5 backdrop-blur-md shadow-[0_0_20px_rgba(207,140,116,0.1)]">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e6b9a6] to-[#8b4a36] shadow-inner">
                <MapPin size={14} className="text-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#cf8c74]">Premium Store</span>
                <span className="text-[11px] font-medium text-gray-300">in Firozabad</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-6xl font-black uppercase leading-[0.9] tracking-tighter text-gray-100 sm:text-7xl lg:text-[7rem]">
              Break <br />
              {/* Copper Gradient Text */}
              <span className="bg-gradient-to-r from-[#e6b9a6] via-[#cf8c74] to-[#8b4a36] bg-clip-text text-transparent drop-shadow-sm">
                Your
              </span>
              <br /> Limits.
            </h1>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
              Clean, precise, and technically-advanced for professionals. Stocking 100% authentic supplements for your ultimate fitness journey.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col w-full sm:flex-row gap-5">
              <Link
                href="/products"
                className="group flex h-14 items-center justify-between rounded-xl bg-gradient-to-b from-[#e6b9a6] to-[#cf8c74] px-8 text-sm font-black text-black shadow-[0_0_30px_rgba(207,140,116,0.2)] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(207,140,116,0.4)]"
              >
                <span>Shop Supplements</span>
                <ArrowRight size={18} className="ml-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="flex h-14 items-center justify-center gap-2 rounded-xl border border-[#cf8c74]/50 bg-black/50 px-8 text-sm font-bold text-[#e6b9a6] backdrop-blur-md transition-all hover:bg-[#cf8c74]/10"
              >
                <MessageSquare size={18} />
                WhatsApp Us
              </a>
            </div>

            {/* Social Proof (Trust Section) */}
            <div className="mt-14 flex items-center gap-5">
              <div className="flex -space-x-4">
                {/* Simulated Avatars using standard UI patterns */}
                <div className="h-11 w-11 rounded-full border-2 border-black bg-zinc-800 bg-[url('https://i.pravatar.cc/100?img=11')] bg-cover" />
                <div className="h-11 w-11 rounded-full border-2 border-black bg-zinc-800 bg-[url('https://i.pravatar.cc/100?img=12')] bg-cover" />
                <div className="h-11 w-11 rounded-full border-2 border-black bg-zinc-800 bg-[url('https://i.pravatar.cc/100?img=33')] bg-cover" />
                <div className="h-11 w-11 rounded-full border-2 border-black bg-zinc-800 bg-[url('https://i.pravatar.cc/100?img=14')] bg-cover" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex gap-1 text-[#cf8c74]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs font-medium text-gray-400">
                  Trusted by 2,000+ local athletes
                </span>
              </div>
            </div>

          </div>

          {/* ================= RIGHT: PRODUCT SHOWCASE ================= */}
          <div className="relative flex items-center justify-center lg:justify-end z-10 mt-10 lg:mt-0">
            
            {/* Background Glass Panel (Performance Hub) */}
            <div className="relative w-full max-w-md rounded-[2rem] border border-[#cf8c74]/20 bg-gradient-to-b from-[#cf8c74]/10 to-transparent p-6 shadow-2xl backdrop-blur-xl sm:p-10">
              
              {/* Top Accent Bar */}
              <div className="absolute top-0 left-1/2 h-1.5 w-1/3 -translate-x-1/2 rounded-b-lg bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />
              
              <h3 className="text-center text-sm font-bold tracking-widest text-[#cf8c74] uppercase mb-8">
                Performance Hub
              </h3>
              
              {/* Central Product Image */}
              <div className="relative z-20 flex justify-center mb-4">
                <div className="absolute top-1/2 left-1/2 -z-10 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cf8c74]/20 blur-[60px]" />
                <img
                  src="/images/products/whey.png"
                  alt="Premium Whey Protein"
                  className="h-[350px] w-auto object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:scale-105 sm:h-[420px]"
                />
              </div>

              {/* Bottom Accent Bar */}
              <div className="absolute bottom-0 left-1/2 h-1.5 w-1/3 -translate-x-1/2 rounded-t-lg bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />
            </div>

            {/* --- FLOATING BENTO CARDS --- */}
            {/* Hidden on very small screens, absolutely positioned on larger ones to overlap the glass panel */}
            
            {/* Top Left: Quality */}
            <div className="absolute -left-6 top-10 z-30 hidden w-48 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#0d0d0d]/90 p-4 shadow-xl backdrop-blur-md md:flex lg:-left-12 lg:top-16">
              <div className="flex items-center justify-between mb-2 border-b border-[#cf8c74]/20 pb-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Quality</span>
                <ShieldCheck size={14} className="text-[#cf8c74]" />
              </div>
              <span className="text-sm font-bold text-white mb-2">100% Authentic</span>
              <div className="h-10 w-full rounded border border-[#cf8c74]/10 bg-white/5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-60" />
            </div>

            {/* Top Right: Focus */}
            <div className="absolute -right-4 top-24 z-30 hidden w-40 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#0d0d0d]/90 p-4 shadow-xl backdrop-blur-md md:flex lg:-right-10 lg:top-32">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Focus</span>
                <Dumbbell size={14} className="text-[#cf8c74]" />
              </div>
              <span className="text-sm font-bold text-white mb-3">Muscle Growth</span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-white/10"><div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" /></div>
                <div className="h-1.5 w-full rounded-full bg-white/10"><div className="h-full w-[60%] rounded-full bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" /></div>
              </div>
            </div>

            {/* Bottom Right: Store Rating */}
            <div className="absolute -right-2 bottom-12 z-30 hidden w-52 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#0d0d0d]/90 p-4 shadow-xl backdrop-blur-md md:flex lg:-right-8 lg:bottom-16">
              <div className="flex items-center justify-between mb-3 border-b border-[#cf8c74]/20 pb-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Top Rated Store</span>
                <Activity size={14} className="text-[#cf8c74]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#cf8c74]/20 to-transparent border border-[#cf8c74]/30">
                  <Award size={20} className="text-[#cf8c74]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Jatavpuri,</span>
                  <span className="text-xs font-medium text-gray-400">Firozabad</span>
                </div>
              </div>
            </div>

            {/* Mobile Fallback (Shows below the image on small screens) */}
            <div className="mt-8 grid grid-cols-2 gap-4 w-full md:hidden">
               <div className="flex flex-col gap-1 rounded-xl border border-[#cf8c74]/30 bg-[#0d0d0d]/80 p-4">
                 <ShieldCheck size={18} className="text-[#cf8c74] mb-1" />
                 <span className="text-[10px] font-bold text-gray-400 uppercase">Quality</span>
                 <span className="text-xs font-bold text-white">100% Authentic</span>
               </div>
               <div className="flex flex-col gap-1 rounded-xl border border-[#cf8c74]/30 bg-[#0d0d0d]/80 p-4">
                 <Award size={18} className="text-[#cf8c74] mb-1" />
                 <span className="text-[10px] font-bold text-gray-400 uppercase">Top Store</span>
                 <span className="text-xs font-bold text-white">Firozabad</span>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}