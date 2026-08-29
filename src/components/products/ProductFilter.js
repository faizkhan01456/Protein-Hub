"use client";

export default function ProductFilter({
  categories,
  selected,
  onChange,
}) {
  return (
    <>
      {/* Added custom scrollbar hiding utilities directly in Tailwind for cleaner UI */}
      <div className="flex gap-3 overflow-x-auto pb-4 pt-2 scrollbar-none snap-x sm:flex-wrap sm:overflow-visible">
      
      {["All", ...categories].map((category) => {
        const active =
          selected === category ||
          (selected === "" && category === "All");

        return (
          <button
            key={category}
            type="button"
            onClick={() =>
              onChange(category === "All" ? "" : category)
            }
            className={`snap-start whitespace-nowrap rounded-full border px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-md ${
              active
                ? "border-[#c59d5f]/50 bg-gradient-to-r from-[#c59d5f]/20 to-transparent text-[#e8d0a5] shadow-[0_0_15px_rgba(197,157,95,0.15)]"
                : "border-white/10 bg-black/40 text-gray-500 hover:-translate-y-0.5 hover:border-[#c59d5f]/30 hover:bg-[#c59d5f]/10 hover:text-white"
            }`}
          >
            {category}
          </button>
        );
      })}
      
    </div>
    </>
  );
}