// ===== [SECTION: LAYOUT / TopBar] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
import { VajraLogo } from "@/components/ui/VajraLogo";
import type { GemCreditEventDetail } from "./GemBurstOverlay";

interface TopBarProps {
  initialGems: number;
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
}

export function TopBar({ initialGems, onOpenDrawer, onOpenSearch }: TopBarProps) {
  const [displayGems, setDisplayGems] = useState(initialGems);

  useEffect(() => {
    setDisplayGems(initialGems);
  }, [initialGems]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<GemCreditEventDetail>).detail;
      const target = detail.newBalance;

      setDisplayGems((prev) => {
        const diff = target - prev;
        if (diff <= 0) return target;
        const steps = 12;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setDisplayGems(Math.round(prev + (diff * step) / steps));
          if (step >= steps) clearInterval(interval);
        }, 25);
        return prev;
      });
    };

    window.addEventListener("vajra:gem-credit", handler);
    return () => window.removeEventListener("vajra:gem-credit", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#070B16]/85 backdrop-blur-xl safe-top">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-slate-900/75 text-slate-200 hover:border-sky-400/40 hover:bg-slate-800/80 hover:text-white active:scale-95 transition"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search chapters, PYQs, coaching, mentors and tools"
            className="hidden sm:flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-slate-900/65 px-3.5 py-2 text-xs text-slate-400 hover:border-sky-400/35 hover:text-slate-200 transition"
          >
            <Search className="h-3.5 w-3.5 text-sky-400" />
            <span>Search PYQs, coaching, mentors...</span>
            <kbd className="ml-2 rounded-md border border-slate-700/80 bg-slate-950/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl K
            </kbd>
          </button>
        </div>

        <Link
          href="/home"
          aria-label="VAJRA Home"
          className="rounded-xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition hover:opacity-95"
        >
          <VajraLogo size="md" />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-slate-900/80 text-slate-300 hover:border-sky-400/40"
          >
            <Search className="h-4 w-4 text-sky-400" />
          </button>

          <Link
            href="/settings"
            title="Vajra Diamonds"
            className="flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 sm:px-3.5 shadow-[0_0_20px_-8px_rgba(34,211,238,0.45)] hover:border-cyan-400/45 transition"
          >
            <VajraDiamondIcon className="h-4 w-4" />
            <span className="font-mono text-sm font-bold text-cyan-100">
              {displayGems.toLocaleString("en-IN")}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
// ===== [END SECTION] =====