import {
  ArrowRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

import {
  STORE,
  getMapsLink,
  getWhatsAppLink,
} from "@/lib/constants";

export const metadata = {
  title: "Contact Us | Guddu Food Supplement House",
  description:
    "Contact Guddu Food Supplement House in Jatavpuri, Firozabad for supplement availability, pricing and store information.",
};

export default function ContactPage() {
  const whatsappMessage = `Hello ${STORE.name}, I want to enquire about your available supplements. Please share current products, sizes, prices and availability.`;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative border-b border-[#c59d5f]/10">

        {/* Ambient Gold Glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[#c59d5f]/10 blur-[150px]" />

        {/* Technical Grid Overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

          {/* Icon Header */}
          <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#c59d5f]/30 bg-gradient-to-br from-[#c59d5f]/10 to-transparent text-[#c59d5f] shadow-[0_0_30px_rgba(197,157,95,0.1)]">
            <MessageCircle size={28} strokeWidth={1.5} />
          </div>

          {/* Eyebrow */}
          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Contact Us
            </p>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl text-5xl font-black uppercase leading-[0.9] tracking-tighter sm:text-6xl lg:text-7xl">
            Let's Talk <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Supplements.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Have a product enquiry? Contact Guddu Food Supplement House before visiting the store. We can help you check products, sizes, prices, and availability.
          </p>

        </div>
      </section>

      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}
      <section className="relative z-10 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">

          {/* =================================================
              CONTACT INFO CARDS
          ================================================= */}
          <div className="rounded-[2.5rem] border border-[#c59d5f]/10 bg-[#0d0d0d]/80 p-8 shadow-2xl backdrop-blur-md sm:p-12">
            
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Get In Touch
            </p>

            <h2 className="mt-4 text-3xl font-black uppercase tracking-tighter sm:text-4xl">
              Visit or Contact Us.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Looking for whey protein, mass gainers, creatine, pre-workout, or other fitness supplements? Get in touch with our store.
            </p>

            {/* INFO LIST */}
            <div className="mt-10 space-y-4">

              {/* ADDRESS */}
              <a
                href={getMapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-5 rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#c59d5f]/30 hover:bg-[#c59d5f]/5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c59d5f]/10 text-[#c59d5f] transition-transform duration-300 group-hover:scale-110">
                  <MapPin size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
                    Store Address
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-gray-300 transition-colors group-hover:text-white">
                    {STORE.address}
                  </span>
                </span>
              </a>

              {/* PHONE */}
              <a
                href={`tel:+91${STORE.phone}`}
                className="group flex items-center gap-5 rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#c59d5f]/30 hover:bg-[#c59d5f]/5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c59d5f]/10 text-[#c59d5f] transition-transform duration-300 group-hover:scale-110">
                  <Phone size={20} />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
                    Phone
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-gray-300 transition-colors group-hover:text-white">
                    +91 {STORE.phone}
                  </span>
                </span>
              </a>

              {/* WHATSAPP */}
              <a
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#25D366]/30 hover:bg-[#25D366]/10"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#25D366]/10 text-[#25D366] transition-transform duration-300 group-hover:scale-110">
                  <MessageCircle size={20} />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
                    WhatsApp
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-gray-300 transition-colors group-hover:text-white">
                    Chat with the store
                  </span>
                </span>
              </a>

              {/* HOURS */}
              <div className="flex items-center gap-5 rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c59d5f]/10 text-[#c59d5f]">
                  <Clock3 size={20} />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
                    Opening Hours
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-gray-300">
                    {STORE.hours}
                  </span>
                </span>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 px-6 text-xs font-bold uppercase tracking-wider text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
              >
                <MessageCircle size={18} strokeWidth={2} />
                WhatsApp
              </a>

              <a
                href={`tel:+91${STORE.phone}`}
                className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#c59d5f]/30 bg-black/40 px-6 text-xs font-bold uppercase tracking-wider text-[#e8d0a5] transition-all duration-300 hover:scale-105 hover:border-[#c59d5f]/60 hover:bg-[#c59d5f]/10 hover:text-white"
              >
                <Phone size={18} strokeWidth={2} />
                Call Store
              </a>
            </div>

          </div>

          {/* =================================================
              MAP / LOCATION CARD
          ================================================= */}
          <a
            href={getMapsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative min-h-[560px] overflow-hidden rounded-[2.5rem] border border-[#c59d5f]/10 bg-black/40"
          >
            {/* Grid */}
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] [background-size:50px_50px]" />

            {/* Map-style lines (Gold Tinted) */}
            <div className="absolute left-[15%] top-[20%] h-px w-[70%] rotate-[15deg] bg-[#c59d5f]/20" />
            <div className="absolute left-[10%] top-[48%] h-px w-[80%] -rotate-[12deg] bg-[#c59d5f]/20" />
            <div className="absolute left-[20%] top-[72%] h-px w-[65%] rotate-[8deg] bg-[#c59d5f]/20" />
            <div className="absolute left-[30%] top-[5%] h-[90%] w-px rotate-[20deg] bg-[#c59d5f]/20" />
            <div className="absolute left-[65%] top-[5%] h-[90%] w-px -rotate-[15deg] bg-[#c59d5f]/20" />

            {/* Gold Glow */}
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[120px] transition-all duration-700 group-hover:bg-[#c59d5f]/20 group-hover:blur-[140px]" />

            {/* Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -inset-8 animate-pulse rounded-full bg-[#c59d5f]/15" />
                <div className="relative grid h-24 w-24 place-items-center rounded-[2rem] border border-[#c59d5f]/40 bg-gradient-to-br from-[#c59d5f] to-[#8c6b36] text-black shadow-[0_20px_40px_rgba(197,157,95,0.4)] transition-transform duration-500 group-hover:scale-110">
                  <MapPin size={36} strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* Location Label */}
            <div className="absolute bottom-6 left-6 right-6 rounded-[2rem] border border-[#c59d5f]/20 bg-black/80 p-6 backdrop-blur-xl transition-colors duration-500 group-hover:border-[#c59d5f]/50">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
                    Our Location
                  </p>
                  <h3 className="mt-2 text-lg font-black uppercase tracking-tight text-white">
                    {STORE.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Jatavpuri, Firozabad, Uttar Pradesh
                  </p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 group-hover:border-[#c59d5f]/50 group-hover:bg-[#c59d5f]/10 group-hover:text-[#e8d0a5]">
                  <ArrowRight size={20} />
                </span>
              </div>
            </div>
          </a>

        </div>
      </section>

      {/* =====================================================
          QUICK HELP
      ===================================================== */}
      <section className="border-y border-[#c59d5f]/10 bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="grid gap-6 md:grid-cols-3">

            {[
              { icon: ShieldCheck, title: "Product Enquiry", desc: "Ask about protein, creatine, mass gainers, and other fitness supplements." },
              { icon: MessageCircle, title: "WhatsApp Support", desc: "Send us a message to check the latest stock and prices before visiting." },
              { icon: MapPin, title: "Easy to Find", desc: "Located centrally in Jatavpuri, Firozabad for convenient local shopping." }
            ].map((feature, idx) => (
              <div key={idx} className="group overflow-hidden rounded-[2rem] border border-[#c59d5f]/10 bg-[#0d0d0d]/80 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#c59d5f]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(197,157,95,0.08)]">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#c59d5f]/20 bg-gradient-to-br from-[#c59d5f]/10 to-transparent text-[#c59d5f] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#e8d0a5]">
                  <feature.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="mt-8 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#e8d0a5]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-500 transition-colors duration-300 group-hover:text-gray-400">
                  {feature.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}
      <section className="relative overflow-hidden py-24 lg:py-32">

        {/* Ambient Gold Glow */}
        <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/10 blur-[150px]" />

        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Need Help?
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#c59d5f]/80" />
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Can't find what you're <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Looking for?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
            Message us on WhatsApp and ask about the specific products, brands, or supplements you need.
          </p>

          <a
            href={getWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 px-8 text-xs font-bold uppercase tracking-wider text-[#25D366] transition-all duration-300 hover:scale-105 hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_rgba(37,211,102,0.2)]"
          >
            <MessageCircle size={18} strokeWidth={2.5} />
            Chat on WhatsApp
            <ArrowRight size={16} />
          </a>

        </div>
      </section>

    </main>
  );
}