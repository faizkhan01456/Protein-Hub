import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-24 lg:py-32">
      
      {/* Background Ambient Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c59d5f]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center z-10 relative">
          
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#c59d5f]/80" />
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#c59d5f]">
              Customer Feedback
            </p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#c59d5f]/80" />
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl">
            What They{" "}
            <span className="bg-gradient-to-r from-[#e8d0a5] via-[#c59d5f] to-[#8c6b36] bg-clip-text text-transparent drop-shadow-sm">
              Say.
            </span>
          </h2>
          
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#c59d5f]/10 bg-[#0d0d0d]/80 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#c59d5f]/40 hover:bg-[#111111] hover:shadow-[0_20px_40px_rgba(197,157,95,0.08)]"
            >
              
              {/* Huge Quote Mark Background Graphic */}
              <div className="absolute -right-2 -top-6 select-none font-serif text-[10rem] leading-none text-white/[0.02] transition-colors duration-500 group-hover:text-[#c59d5f]/[0.05]">
                &rdquo;
              </div>

              <div className="relative z-10">
                {/* Gold Stars */}
                <div className="flex gap-1 text-[#c59d5f]">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star
                      key={index}
                      size={16}
                      fill="currentColor"
                      className="drop-shadow-[0_0_8px_rgba(197,157,95,0.3)]"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="mt-6 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="relative z-10 mt-8 flex items-center gap-4 border-t border-white/5 pt-6 transition-colors duration-300 group-hover:border-[#c59d5f]/20">
                
                {/* Generated Avatar from Name */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c59d5f]/30 bg-gradient-to-br from-[#c59d5f]/20 to-transparent shadow-inner">
                  <span className="text-sm font-black text-[#e8d0a5]">
                    {review.name.charAt(0)}
                  </span>
                </div>

                <div className="flex flex-col">
                  <p className="text-sm font-bold text-white transition-colors duration-300 group-hover:text-[#e8d0a5]">
                    {review.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-600">
                    Verified Customer
                  </p>
                </div>
                
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}