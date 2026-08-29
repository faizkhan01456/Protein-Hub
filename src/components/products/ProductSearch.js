"use client";

import { Search, X } from "lucide-react";

export default function ProductSearch({
  value,
  onChange,
}) {
  return (
    <div className="relative w-full max-w-md">

      {/* Input Field (Peer) */}
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for your fuel..."
        className="peer h-14 w-full rounded-full border border-white/10 bg-[#0d0d0d]/80 pl-12 pr-12 text-sm text-white outline-none backdrop-blur-md placeholder:text-gray-600 transition-all duration-300 hover:border-white/20 hover:bg-[#111] focus:border-[#c59d5f]/50 focus:bg-[#0a0a0a] focus:shadow-[0_0_20px_rgba(197,157,95,0.15)]"
      />

      {/* Search Icon - Changes to Gold on Input Focus */}
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition-colors duration-300 peer-focus:text-[#c59d5f]"
      />

      {/* Clear Button */}
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition-all duration-300 hover:bg-[#c59d5f]/10 hover:text-[#e8d0a5]"
          aria-label="Clear search"
        >
          <X size={16} strokeWidth={2.5} />
        </button>
      )}

    </div>
  );
}