import {
  ShieldCheck,
  Store,
  MessageCircle,
} from "lucide-react";

const items = [
  {
    num: "01",
    icon: Store,
    title: "Local Store",
    text: "Visit our physical supplement store in Jatavpuri, Firozabad.",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Wide Selection",
    text: "Explore protein, creatine, gainers, pre-workout and more.",
  },
  {
    num: "03",
    icon: MessageCircle,
    title: "Easy Enquiry",
    text: "Contact us directly on WhatsApp for product availability.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-24 lg:py-32">
      
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#cf8c74]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center md:text-left md:mx-0">
          
          <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#cf8c74]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#cf8c74]">
              The Guddu Advantage
            </p>
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            Your Local <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#e6b9a6] via-[#cf8c74] to-[#8b4a36] bg-clip-text text-transparent drop-shadow-sm">
              Fitness Store.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-gray-400 sm:text-base max-w-md mx-auto md:mx-0">
            A convenient, trusted local destination for athletes and fitness enthusiasts looking for genuine supplements in Firozabad.
          </p>

        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[2rem] border border-[#cf8c74]/10 bg-[#0d0d0d]/80 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#cf8c74]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(207,140,116,0.08)]"
              >
                
                {/* Large Faded Number in Background */}
                <div className="absolute -right-4 -top-8 select-none text-[8rem] font-black leading-none text-white/[0.02] transition-colors duration-500 group-hover:text-[#cf8c74]/[0.05]">
                  {item.num}
                </div>

                {/* Card Content (z-10 ensures it sits above the background number) */}
                <div className="relative z-10">
                  
                  {/* Icon Box */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#cf8c74]/20 bg-gradient-to-br from-[#cf8c74]/10 to-transparent text-[#cf8c74] transition-all duration-500 group-hover:scale-110 group-hover:border-[#cf8c74]/50 group-hover:text-[#e6b9a6]">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-8 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#e6b9a6]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-500 transition-colors duration-300 group-hover:text-gray-400">
                    {item.text}
                  </p>
                  
                </div>

                {/* Subtle bottom gradient line on hover */}
                <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 bg-gradient-to-r from-[#e6b9a6] to-[#8b4a36] opacity-0 transition-all duration-500 group-hover:w-1/2 group-hover:opacity-100 rounded-t-full" />
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}