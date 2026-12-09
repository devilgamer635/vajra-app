// ===== [SECTION: LAYOUT / GemBurstOverlay] =====
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface GemCreditEventDetail {
  awarded: number;
  newBalance: number;
  isDiamond?: boolean;
  diamondsCount?: number;
  tierUp?: {
    upgraded: boolean;
    newTierName: string;
    newTierColor: string;
  };
}

/** Helper to trigger the gem burst + balance roll-up from anywhere in the app */
export function emitGemCredit(detail: GemCreditEventDetail) {
  if (typeof window !== "undefined" && detail.awarded > 0) {
    window.dispatchEvent(new CustomEvent("vajra:gem-credit", { detail }));
  }
}

export function GemBurstOverlay() {
  const [burst, setBurst] = useState<(GemCreditEventDetail & { id: number }) | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<GemCreditEventDetail>;
      setBurst({ ...custom.detail, id: Date.now() });
      setTimeout(() => setBurst(null), custom.detail.isDiamond ? 3200 : 2100);
    };
    window.addEventListener("vajra:gem-credit", handler);
    return () => window.removeEventListener("vajra:gem-credit", handler);
  }, []);

  const shardAngles = burst?.isDiamond
    ? [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
    : [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <AnimatePresence>
      {burst && (
        <div
          key={burst.id}
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center"
        >
          {/* Crystal shard burst */}
          {shardAngles.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const dist = burst.isDiamond ? 135 : 85;
            return (
              <motion.span
                key={idx}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: 0,
                  x: Math.cos(rad) * dist,
                  y: Math.sin(rad) * dist,
                  scale: burst.isDiamond ? 1.3 : 0.95,
                  rotate: deg + 90,
                }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute h-3 w-3 bg-gradient-to-br from-vajra-cyan via-vajra-ice to-vajra-pink"
                style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
              />
            );
          })}

          {/* Floating +N 💎 / Diamond / Tier-Up Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.8 }}
            animate={{ opacity: 1, y: -28, scale: 1 }}
            exit={{ opacity: 0, y: -64, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="flex flex-col items-center gap-1 rounded-2xl vajra-glass vajra-prism-border px-5 py-3 shadow-neon-cyan"
          >
            <span className="font-mono text-xl sm:text-2xl font-bold text-vajra-cyan">
              +{burst.awarded} 💎
            </span>
            {burst.isDiamond && (
              <span className="text-xs font-display font-semibold uppercase tracking-widest text-vajra-pink">
                ✦ {burst.diamondsCount} Diamond Reward Unlocked!
              </span>
            )}
            {burst.tierUp?.upgraded && (
              <span
                style={{ color: burst.tierUp.newTierColor }}
                className="text-xs font-display font-bold uppercase tracking-widest"
              >
                ▲ Promoted to {burst.tierUp.newTierName}!
              </span>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====