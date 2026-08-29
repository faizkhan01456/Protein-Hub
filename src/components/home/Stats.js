const stats = [
  ["25+", "Product Categories"],
  ["4.9★", "Customer Rating"],
  ["9 PM", "Open Until"],
  ["100%", "Local Service"],
];

export default function Stats() {
  return (
    <section className="relative z-10 w-full bg-[#0a0a0a] px-6 py-12 lg:px-8">
      
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center -z-10 overflow-hidden">
        <div className="h-32 w-full max-w-4xl bg-[#cf8c74]/5 blur-[80px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        
        {/* Container: Perfect Grid Borders with Copper Tint */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-[#cf8c74]/20 bg-[#cf8c74]/20 shadow-[0_0_30px_rgba(207,140,116,0.03)] backdrop-blur-xl lg:grid-cols-4">
          
          {stats.map(([value, label]) => (
            <div
              key={label}
              className="group flex flex-col items-center justify-center bg-[#0d0d0d]/95 p-8 text-center transition-all duration-300 hover:bg-[#cf8c74]/[0.08]"
            >
              {/* Copper Gradient Value */}
              <div className="text-3xl font-black tracking-tighter sm:text-4xl">
                <span className="bg-gradient-to-br from-[#e6b9a6] via-[#cf8c74] to-[#8b4a36] bg-clip-text text-transparent drop-shadow-sm transition-transform duration-300 group-hover:scale-105 inline-block">
                  {value}
                </span>
              </div>
              
              {/* Label */}
              <div className="mt-2 text-[10px] font-bold uppercase tracking-[2px] text-gray-500 transition-colors duration-300 group-hover:text-[#cf8c74]">
                {label}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}