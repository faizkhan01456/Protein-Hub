import Link from "next/link";
import {
  ArrowRight,
  Check,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";

import { STORE, getMapsLink, getWhatsAppLink } from "@/lib/constants";

export const metadata = {
  title: "About Us | Guddu Food Supplement House",
  description:
    "Learn about Guddu Food Supplement House in Jatavpuri, Firozabad — your local destination for protein, supplements and fitness nutrition.",
};

export default function AboutPage() {
  const whatsappMessage = `Hello ${STORE.name}, I want to know more about your supplement store and available products.`;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative border-b border-[#c59d5f]/10">
        
        {/* Ambient Gold Glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[#c59d5f]/10 blur-[150px]" />
        
        {/* Technical Grid Overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              About Guddu Supplements
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-8 max-w-4xl text-5xl font-black uppercase leading-[0.9] tracking-tighter sm:text-6xl lg:text-7xl">
            Fueling Your <br />
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Fitness Journey.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base sm:leading-8">
            Guddu Food Supplement House is a local fitness nutrition store serving athletes, gym enthusiasts, and fitness-focused customers in Jatavpuri, Firozabad.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-8 text-xs font-bold uppercase tracking-wider text-[#e8d0a5] backdrop-blur-md transition-all duration-300 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
            >
              Explore Products
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#25D366]/20 bg-[#25D366]/10 px-8 text-xs font-bold uppercase tracking-wider text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
            >
              <MessageCircle size={17} strokeWidth={2.5} />
              Talk on WhatsApp
            </a>
          </div>

        </div>
      </section>

      {/* =====================================================
          STATS (Using 1px gap trick)
      ===================================================== */}
      <section className="relative z-10 w-full bg-[#0a0a0a] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-[#c59d5f]/20 bg-[#c59d5f]/20 shadow-[0_0_30px_rgba(197,157,95,0.03)] backdrop-blur-xl lg:grid-cols-4">
            
            {[
              { value: "25+", label: "Product Categories" },
              { value: "4.9★", label: "Customer Rating" },
              { value: "9 PM", label: "Open Until" },
              { value: "100%", label: "Local Service" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center justify-center bg-[#0d0d0d]/95 p-8 text-center transition-all duration-300 hover:bg-[#c59d5f]/[0.08]"
              >
                <div className="text-3xl font-black tracking-tighter sm:text-4xl">
                  <span className="bg-gradient-to-br from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm transition-transform duration-300 group-hover:scale-105 inline-block">
                    {stat.value}
                  </span>
                </div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[2px] text-gray-500 transition-colors duration-300 group-hover:text-[#c59d5f]">
                  {stat.label}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          OUR STORY
      ===================================================== */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          
          {/* LEFT: Text Content */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
                Our Story
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-5xl lg:text-6xl">
              Your Local Source For <br />
              <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
                Better Nutrition.
              </span>
            </h2>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-400">
              <p>
                Finding genuine fitness supplements should not be difficult. That is why Guddu Food Supplement House focuses on bringing a wide range of authentic fitness nutrition products closer to the local community.
              </p>
              <p>
                From premium whey protein and mass gainers to creatine, pre-workout formulas, vitamins, and recovery nutrition, our goal is to make it easier for athletes to find products suited to their specific regimen.
              </p>
              <p>
                We believe good service starts with listening to customers, helping them understand their options, and keeping the shopping experience transparent and simple.
              </p>
            </div>
          </div>

          {/* RIGHT: Glassmorphic Mission Card */}
          <div className="relative">
            <div className="absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[100px]" />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#c59d5f]/20 bg-[#0d0d0d]/80 p-8 shadow-2xl backdrop-blur-xl sm:p-12">
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-1/2 h-1.5 w-1/3 -translate-x-1/2 rounded-b-lg bg-gradient-to-r from-[#e8d0a5] to-[#8c6b36]" />

              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#c59d5f]/30 bg-gradient-to-br from-[#c59d5f]/10 to-transparent text-[#c59d5f]">
                <Target size={28} strokeWidth={1.5} />
              </div>

              <h3 className="mt-8 text-2xl font-black tracking-tight text-white">
                Our Mission
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                To provide fitness enthusiasts with convenient access to quality nutrition products while delivering honest, friendly, and localized customer service.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/5 pt-8">
                {[
                  "Wide range of authentic supplements",
                  "Customer-focused expert guidance",
                  "Convenient local shopping experience",
                  "Curated fitness-focused product selection",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-4 text-sm text-gray-300">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#c59d5f]/10 text-[#c59d5f]">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}
      <section className="relative border-y border-[#c59d5f]/10 bg-[#0a0a0a] py-24 lg:py-32">
        
        <div className="absolute right-0 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 translate-x-1/3 rounded-full bg-[#c59d5f]/5 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-5xl">
              Built Around Your{" "}
              <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
                Goals.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-400">
              Everything we do is focused on making your supplement shopping experience easier, more reliable, and highly effective.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Quality Products", desc: "A wide selection of genuine fitness nutrition products for varying training goals." },
              { icon: Users, title: "Local Service", desc: "Friendly, face-to-face service right here in Jatavpuri, Firozabad." },
              { icon: Zap, title: "Fitness Focused", desc: "Specialized inventory across protein, performance, recovery, and everyday health." },
              { icon: MessageCircle, title: "Easy Enquiry", desc: "Instantly check stock, sizes, prices, and availability via WhatsApp." },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-[2rem] border border-[#c59d5f]/10 bg-[#0d0d0d]/80 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#c59d5f]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(197,157,95,0.08)]"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#c59d5f]/20 bg-gradient-to-br from-[#c59d5f]/10 to-transparent text-[#c59d5f] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#e8d0a5]">
                  <item.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="mt-8 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#e8d0a5]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-500 transition-colors duration-300 group-hover:text-gray-400">
                  {item.desc}
                </p>
                {/* Hover line */}
                <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 bg-gradient-to-r from-[#e8d0a5] to-[#8c6b36] opacity-0 transition-all duration-500 group-hover:w-1/2 group-hover:opacity-100 rounded-t-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          STORE INFO
      ===================================================== */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="overflow-hidden rounded-[3rem] border border-[#c59d5f]/20 bg-[#0d0d0d]/90 shadow-2xl backdrop-blur-xl">
            <div className="grid lg:grid-cols-2">
              
              {/* LEFT: INFO */}
              <div className="p-8 sm:p-12 lg:p-16">
                <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
                  Visit Our Store
                </span>
                
                <h2 className="mt-4 text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
                  Come Meet Us.
                </h2>
                
                <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-400">
                  Step into Guddu Food Supplement House in Jatavpuri to explore our full range of fitness nutrition in person.
                </p>

                <div className="mt-10 space-y-6">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c59d5f]/10 text-[#c59d5f] border border-[#c59d5f]/20">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white">Store Address</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{STORE.address}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c59d5f]/10 text-[#c59d5f] border border-[#c59d5f]/20">
                      <Star size={18} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white">Customer Rating</p>
                      <p className="mt-1.5 text-sm text-gray-400">4.9 / 5 based on local customer reviews</p>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href={getMapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-6 text-xs font-bold uppercase tracking-wider text-[#e8d0a5] backdrop-blur-md transition-all duration-300 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
                  >
                    <MapPin size={16} />
                    Get Directions
                  </a>

                  <a
                    href={getWhatsAppLink(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#25D366]/20 bg-[#25D366]/10 px-6 text-xs font-bold uppercase tracking-wider text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle size={16} />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* RIGHT: VISUAL */}
              <div className="relative min-h-[350px] overflow-hidden border-t border-[#c59d5f]/10 bg-black/40 lg:border-l lg:border-t-0">
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] [background-size:45px_45px]" />
                <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[100px]" />

                <div className="relative flex h-full items-center justify-center p-8">
                  <div className="text-center">
                    <div className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] border border-[#c59d5f]/30 bg-gradient-to-br from-[#c59d5f]/20 to-transparent shadow-[0_0_40px_rgba(197,157,95,0.2)]">
                      <MapPin size={40} className="text-[#e8d0a5]" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-8 text-3xl font-black uppercase tracking-tighter text-white">
                      Jatavpuri
                    </h3>
                    <p className="mt-2 text-sm text-[#c59d5f]">
                      Firozabad, Uttar Pradesh
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c59d5f]/20 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-gray-300">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]"></span>
                      </span>
                      Open daily until 9 PM
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}
      <section className="relative overflow-hidden border-t border-[#c59d5f]/10 bg-[#0a0a0a] py-24 lg:py-32">
        
        <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[150px]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
          
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Ready to Start?
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#c59d5f]/80" />
          </div>

          <h2 className="text-5xl font-black uppercase tracking-tighter text-white sm:text-6xl lg:text-7xl">
            Find Your{" "}
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Fuel.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Explore our curated supplement categories or contact the store directly to check product availability and current pricing.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-8 text-xs font-bold uppercase tracking-wider text-[#e8d0a5] backdrop-blur-md transition-all duration-300 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
            >
              Explore Products
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#25D366]/20 bg-[#25D366]/10 px-8 text-xs font-bold uppercase tracking-wider text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
            >
              <MessageCircle size={17} strokeWidth={2.5} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}