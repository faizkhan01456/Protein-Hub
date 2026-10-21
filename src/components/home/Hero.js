"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  MessageSquare,
  Star,
  Dumbbell,
  Award,
  Activity,
} from "lucide-react";

import { getWhatsAppLink } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#0a0a0a] pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28">
      {/* Background effects */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-[#cf8c74]/10 blur-[90px] sm:h-[500px] sm:w-[500px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 sm:bg-[size:40px_40px]" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-w-0 grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-12">
          {/* LEFT: CONTENT */}
          <div className="relative z-10 flex min-w-0 flex-col items-start">
            {/* Location badge */}
            <div className="mb-6 flex max-w-full items-center gap-3 rounded-full border border-[#cf8c74]/30 bg-black/50 p-1.5 pr-4 shadow-[0_0_20px_rgba(207,140,116,0.08)] backdrop-blur-md sm:mb-8">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e6b9a6] to-[#8b4a36]">
                <MapPin size={15} className="text-black" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#cf8c74]">
                  Premium Store
                </p>
                <p className="text-xs text-gray-300">in Firozabad</p>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-5xl font-black uppercase leading-[0.92] tracking-tighter text-gray-100 min-[390px]:text-6xl sm:text-7xl lg:text-[6rem] xl:text-[7rem]">
              Break
              <br />
              <span className="bg-gradient-to-r from-[#e6b9a6] via-[#cf8c74] to-[#8b4a36] bg-clip-text text-transparent">
                Your
              </span>
              <br />
              Limits.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 sm:mt-8 sm:text-base lg:text-lg">
              Clean, precise, and technically advanced supplements for
              professionals. Discover 100% authentic products for your
              ultimate fitness journey.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 min-[480px]:flex-row sm:mt-10 sm:gap-4">
              <Link
                href="/products"
                className="group flex h-12 w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-b from-[#e6b9a6] to-[#cf8c74] px-5 text-sm font-black text-black shadow-[0_0_25px_rgba(207,140,116,0.15)] transition-all hover:shadow-[0_0_35px_rgba(207,140,116,0.3)] min-[480px]:h-14 min-[480px]:w-auto min-[480px]:px-6"
              >
                <span>Shop Supplements</span>
                <ArrowRight
                  size={18}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#cf8c74]/50 bg-white/[0.02] px-5 text-sm font-bold text-[#e6b9a6] transition-colors hover:bg-[#cf8c74]/10 min-[480px]:h-14 min-[480px]:w-auto min-[480px]:px-6"
              >
                <MessageSquare size={18} />
                WhatsApp Us
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-9 flex flex-wrap items-center gap-4 sm:mt-12 sm:gap-5">
              <div className="flex shrink-0 -space-x-3">
                {[
                  "https://i.pravatar.cc/100?img=11",
                  "https://i.pravatar.cc/100?img=12",
                  "https://i.pravatar.cc/100?img=33",
                  "https://i.pravatar.cc/100?img=14",
                ].map((avatar) => (
                  <img
                    key={avatar}
                    src={avatar}
                    alt="Local athlete"
                    loading="lazy"
                    className="h-9 w-9 rounded-full border-2 border-[#0a0a0a] object-cover sm:h-11 sm:w-11"
                  />
                ))}
              </div>

              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex gap-1 text-[#cf8c74]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      fill="currentColor"
                      className="sm:h-4 sm:w-4"
                    />
                  ))}
                </div>

                <span className="text-xs leading-5 text-gray-400 sm:text-sm">
                  Trusted by 2,000+ local athletes
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: PRODUCT SHOWCASE */}
          <div className="relative z-10 mx-auto mt-2 w-full min-w-0 max-w-md lg:mt-0 lg:max-w-none lg:pl-5">
            {/* Product panel */}
            <div className="relative w-full overflow-hidden rounded-[1.75rem] border border-[#cf8c74]/20 bg-gradient-to-b from-[#cf8c74]/10 via-[#15100f]/70 to-transparent px-5 py-7 shadow-2xl sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-10">
              {/* Accent bars */}
              <div className="absolute left-1/2 top-0 h-1.5 w-1/3 -translate-x-1/2 rounded-b-lg bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />

              <h2 className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#cf8c74] sm:text-sm sm:tracking-widest">
                Performance Hub
              </h2>

              <p className="mb-2 text-center text-xs text-gray-500">
                Fuel your next level.
              </p>

              {/* Product image */}
              <div className="relative flex min-h-[260px] items-center justify-center sm:min-h-[350px] lg:min-h-[390px]">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cf8c74]/20 blur-[55px] sm:h-64 sm:w-64" />

                <img
                  src="/images/products/whey.png"
                  alt="Premium Whey Protein"
                  className="relative z-10 h-[250px] w-full max-w-[230px] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:scale-105 sm:h-[340px] sm:max-w-[300px] lg:h-[390px] lg:max-w-[330px]"
                />
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-1/2 h-1.5 w-1/3 -translate-x-1/2 rounded-t-lg bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />
            </div>

            {/* Desktop floating cards */}
            <div className="absolute -left-2 top-16 z-20 hidden w-40 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#101010]/95 p-4 shadow-xl backdrop-blur-md md:flex lg:-left-5 lg:w-44">
              <div className="mb-3 flex items-center justify-between border-b border-[#cf8c74]/20 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Quality
                </span>
                <ShieldCheck size={17} className="text-[#cf8c74]" />
              </div>
              <span className="text-sm font-bold text-white">
                100% Authentic
              </span>
              <p className="mt-1 text-xs text-gray-500">
                Genuine supplements
              </p>
            </div>

            <div className="absolute -right-2 top-28 z-20 hidden w-36 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#101010]/95 p-4 shadow-xl backdrop-blur-md md:flex lg:-right-5 lg:w-40">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Focus
                </span>
                <Dumbbell size={17} className="text-[#cf8c74]" />
              </div>
              <span className="text-sm font-bold text-white">
                Muscle Growth
              </span>
              <div className="mt-3 space-y-2">
                <div className="h-1.5 rounded-full bg-white/10">
                  <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />
                </div>
                <div className="h-1.5 rounded-full bg-white/10">
                  <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36]" />
                </div>
              </div>
            </div>

            <div className="absolute -right-2 bottom-12 z-20 hidden w-48 flex-col rounded-xl border border-[#cf8c74]/30 bg-[#101010]/95 p-4 shadow-xl backdrop-blur-md md:flex lg:-right-5 lg:w-52">
              <div className="mb-3 flex items-center justify-between border-b border-[#cf8c74]/20 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Top Rated Store
                </span>
                <Activity size={17} className="text-[#cf8c74]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cf8c74]/30 bg-[#cf8c74]/10">
                  <Award size={20} className="text-[#cf8c74]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Jatavpuri</p>
                  <p className="text-xs text-gray-400">Firozabad</p>
                </div>
              </div>
            </div>

            {/* Mobile trust cards */}
            <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
              <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-[#cf8c74]/25 bg-[#101010] p-3 sm:p-4">
                <ShieldCheck size={20} className="text-[#cf8c74]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 sm:text-xs">
                  Quality
                </span>
                <span className="text-xs font-bold leading-5 text-white sm:text-sm">
                  100% Authentic
                </span>
              </div>

              <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-[#cf8c74]/25 bg-[#101010] p-3 sm:p-4">
                <Award size={20} className="text-[#cf8c74]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 sm:text-xs">
                  Top Store
                </span>
                <span className="text-xs font-bold leading-5 text-white sm:text-sm">
                  Firozabad
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
