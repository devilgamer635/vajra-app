// ===== [SECTION: LAYOUT / GemBurstOverlay] =====
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";

export interface GemCreditEventDetail {
  awarded: number;
  newBalance: number;
  label?: string;
  isDiamond?: boolean;
  diamondsCount?: number;
  tierUp?: {
    upgraded: boolean;
    newTierName: string;
    newTierColor: string;
  };
}

export function emitGemCredit(detail: GemCreditEventDetail) {
  if (typeof window !== "undefined" && detail.awarded > 0) {
    window.dispatchEvent(new CustomEvent("VIRTUS:gem-credit", { detail }));
  }
}

const SPARKS = [
  { x: -34, y: -28, color: "#38BDF8" },
  { x: 36, y: -26, color: "#F59E0B" },
  { x: -24, y: -42, color: "#67E8F9" },
  { x: 24, y: -40, color: "#FDE68A" },
  { x: 0, y: -48, color: "#38BDF8" },
];

export function GemBurstOverlay() {
  const [toast, setToast] = useState<(GemCreditEventDetail & { id: number }) | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<GemCreditEventDetail>;
      setToast({ ...custom.detail, id: Date.now() });
      setTimeout(() => setToast(null), 2900);
    };
    window.addEventListener("VIRTUS:gem-credit", handler);
    return () => window.removeEventListener("VIRTUS:gem-credit", handler);
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <div
          key={toast.id}
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 right-5 z-[70]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="relative flex items-center gap-3 rounded-2xl border border-amber-400/35 bg-gradient-to-r from-[#0C1428]/95 via-[#0F1A33]/95 to-[#161B2E]/95 px-4 py-3 shadow-[0_18px_50px_-12px_rgba(56,189,248,0.45)] backdrop-blur-xl"
          >
            {/* Celebratory burst particles */}
            {SPARKS.map((sp, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, x: sp.x, y: sp.y, scale: 1.25 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                style={{ backgroundColor: sp.color }}
                className="pointer-events-none absolute left-7 top-4 h-1.5 w-1.5 rounded-full"
              />
            ))}

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15">
              <VajraDiamondIcon className="h-5 w-5" />
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1.5 font-mono text-sm font-bold text-cyan-200">
                +{toast.awarded} {toast.label || "VIRTUS Diamonds"}
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              </span>
              {toast.isDiamond && (
                <span className="text-[11px] text-amber-200/90">
                  Milestone unlocked: {toast.diamondsCount} Diamond Reward
                </span>
              )}
              {toast.tierUp?.upgraded && (
                <span style={{ color: toast.tierUp.newTierColor }} className="text-xs font-semibold">
                  Scholar Tier promoted to {toast.tierUp.newTierName}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====
