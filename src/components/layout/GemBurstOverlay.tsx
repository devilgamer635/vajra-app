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

export function emitGemCredit(detail: GemCreditEventDetail) {
  if (typeof window !== "undefined" && detail.awarded > 0) {
    window.dispatchEvent(new CustomEvent("vajra:gem-credit", { detail }));
  }
}

export function GemBurstOverlay() {
  const [toast, setToast] = useState<(GemCreditEventDetail & { id: number }) | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<GemCreditEventDetail>;
      setToast({ ...custom.detail, id: Date.now() });
      setTimeout(() => setToast(null), 2600);
    };
    window.addEventListener("vajra:gem-credit", handler);
    return () => window.removeEventListener("vajra:gem-credit", handler);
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col gap-0.5 rounded-xl border border-sky-400/35 bg-slate-900/95 px-4 py-3 shadow-xl backdrop-blur-md"
          >
            <span className="font-mono text-sm font-semibold text-sky-300">
              +{toast.awarded} 💎 Study Credit Earned
            </span>
            {toast.isDiamond && (
              <span className="text-xs text-slate-300">
                Milestone unlocked: {toast.diamondsCount} Diamond Reward
              </span>
            )}
            {toast.tierUp?.upgraded && (
              <span style={{ color: toast.tierUp.newTierColor }} className="text-xs font-semibold">
                Scholar Tier updated to {toast.tierUp.newTierName}
              </span>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====