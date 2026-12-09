// ===== [SECTION: LAYOUT / TopBar] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setDisplayGems(initialGems);
  }, [initialGems]);

  // Smooth rolling counter when gems are credited
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<GemCreditEventDetail>).detail;
      const target = detail.newBalance;
      setPulse(true);
      setTimeout(() => setPulse(false), 900);

      setDisplayGems((prev) => {
        const diff = target - prev;
        if (diff <= 0) return target;
        const steps = 16;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setDisplayGems(Math.round(prev + (diff * step) / steps));
          if (step >= steps) clearInterval(interval);
        }, 30);
        return prev;
      });
    };

    window.addEventListener("vajra:gem-credit", handler);
    return () => window.removeEventListener("vajra:gem-credit", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-vajra-ice/10 bg-[#050810]/80 backdrop-blur-xl safe-top">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">
        {/* Top-Left: Navigation Drawer Trigger + Quick Search */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-vajra-ice/15 bg-white/[0.04] text-vajra-ice hover:border-vajra-cyan/50 hover:text-vajra-cyan transition"
          >
            <Menu className="h-5 w-5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={onOpenSearch}
            aria-label="Search chapters and topics"
            className="hidden sm:flex items-center gap-2 rounded-xl border border-vajra-ice/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400 hover:border-vajra-cyan/40 hover:text-vajra-ice transition"
          >
            <Search className="h-3.5 w-3.5 text-vajra-cyan" />
            <span>Search chapters...</span>
          </motion.button>
        </div>

        {/* Centre: VAJRA Brand & Diamond-Bolt Logo */}
        <Link
          href="/home"
          aria-label="VAJRA Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vajra-cyan rounded-xl px-2 py-1"
        >
          <VajraLogo size="md" />
        </Link>

        {/* Top-Right: Search (mobile) + Animated Vajra Gems Balance */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-xl border border-vajra-ice/10 bg-white/[0.03] text-slate-300"
          >
            <Search className="h-4 w-4 text-vajra-cyan" />
          </button>

          <motion.div
            animate={pulse ? { scale: [1, 1.14, 1] } : {}}
            transition={{ duration: 0.45 }}
            title="Vajra Gems Balance"
            className="flex items-center gap-1.5 rounded-2xl vajra-glass vajra-prism-border px-3 py-1.5 sm:px-4"
          >
            <span className="inline-block animate-pulse-glow text-base sm:text-lg" aria-hidden="true">
              💎
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-vajra-ice">
              {displayGems.toLocaleString("en-IN")}
            </span>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
// ===== [END SECTION] =====