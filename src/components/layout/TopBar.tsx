// ===== [SECTION: LAYOUT / TopBar] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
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
    let active = true;
    fetch("/api/profile/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const live = d?.profile?.vajra_gems_balance;
        if (active && typeof live === "number") setDisplayGems(live);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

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

    window.addEventListener("VIRTUS:gem-credit", handler);
    return () => window.removeEventListener("VIRTUS:gem-credit", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-2xl safe-top">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-3 sm:px-6">
        {/* Top-Left: Sidebar + Search */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-slate-900 active:scale-95 transition"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex h-9 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 sm:px-3 text-xs text-zinc-400 hover:border-white/25 hover:bg-white/[0.08] hover:text-slate-900 active:scale-95 transition"
          >
            <Search className="h-3.5 w-3.5 text-slate-700" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden lg:inline rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Center: Clean VIRTUS Wordmark Only */}
        <div className="flex justify-center">
          <Link
            href="/home"
            aria-label="VIRTUS Home"
            className="font-display text-base sm:text-lg font-extrabold tracking-[0.26em] text-slate-900 hover:opacity-85 transition"
          >
            VIRTUS
          </Link>
        </div>

        {/* Top-Right: Diamonds Count */}
        <div className="flex items-center justify-end">
          <Link
            href="/settings"
            title="VIRTUS Diamonds"
            className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 hover:border-white/25 hover:bg-white/[0.08] transition"
          >
            <VajraDiamondIcon className="h-4 w-4" />
            <span className="font-mono text-xs sm:text-sm font-bold text-slate-900">
              {displayGems.toLocaleString("en-IN")}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
// ===== [END SECTION] =====

