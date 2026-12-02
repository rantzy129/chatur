"use client";

import { useState } from "react";
import Link from "next/link";
import { Snowflake, ArrowRight, X, Gift } from "lucide-react";

/**
 * Floating bottom-left Christmas Sale promotional card.
 * Collapses into a compact pill when dismissed so users can reopen it anytime.
 */
export default function HolidayFloater() {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Open Christmas Sale promotion"
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0A0A0B]/95 text-white border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl hover:scale-105 active:scale-95 transition-all cursor-pointer select-none"
      >
        <Snowflake className="h-3.5 w-3.5 text-[#E53935]" />
        <span className="text-xs font-bold font-sans tracking-tight">
          Xmas Sale
        </span>
        <span className="px-1.5 py-0.5 rounded-full bg-[#E53935] text-[10px] font-black">
          -70%
        </span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Christmas Sale Promotion"
      className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 w-[260px] sm:w-[285px] rounded-3xl bg-white/90 backdrop-blur-2xl border border-zinc-200/90 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] p-4 text-black select-none transition-all animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-start gap-2.5">
          <div className="h-9 w-9 rounded-2xl bg-[#0A0A0B] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Gift className="h-4 w-4 text-[#E53935]" />
          </div>
          <div>
            <p className="text-sm font-extrabold font-sans tracking-tight text-black leading-tight">
              Up to 70% OFF Holiday Drop
            </p>
            <p className="text-[11px] text-zinc-500 font-sans mt-0.5 leading-snug">
              Save on VIP &amp; Peace Cleaner passes this December.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize Christmas sale card"
          className="p-1 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition-colors shrink-0 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <Link
        href="/#pricing"
        className="w-full py-2.5 px-3.5 rounded-2xl bg-[#E53935] hover:bg-[#c62828] active:scale-[0.98] text-white font-bold font-sans text-xs tracking-wide flex items-center justify-between transition-all shadow-md shadow-red-500/20"
      >
        <span>Claim Holiday Deal</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </aside>
  );
}
