// ===== [SECTION: LAYOUT / TopBar] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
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
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/90 bg-[#090D16]/90 backdrop-blur-md safe-top">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 hover:border-slate-700 hover:text-white transition"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search chapters and topics"
            className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition"
          >
            <Search className="h-3.5 w-3.5 text-sky-400" />
            <span>Search chapters or topics...</span>
          </button>
        </div>

        <Link
          href="/home"
          aria-label="VAJRA Home"
          className="rounded-xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <VajraLogo size="md" />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300"
          >
            <Search className="h-4 w-4 text-sky-400" />
          </button>

          <div
            title="Study Credits"
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/85 px-3 py-1.5 sm:px-3.5"
          >
            <span className="text-sm" aria-hidden="true">
              💎
            </span>
            <span className="font-mono text-sm font-semibold text-slate-100">
              {displayGems.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
// ===== [END SECTION] =====