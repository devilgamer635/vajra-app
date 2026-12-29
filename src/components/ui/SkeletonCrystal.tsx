// ===== [SECTION: UI / SkeletonCrystal] =====
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonCrystalProps {
  className?: string;
}

/** Crystal-shine skeleton placeholder for fast perceived loading */
export function SkeletonCrystal({ className }: SkeletonCrystalProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-VIRTUS-ice/10 bg-white/[0.04]",
        className
      )}
    >
      <div className="absolute inset-0 -translate-x-full animate-prism-shimmer bg-gradient-to-r from-transparent via-VIRTUS-cyan/15 to-transparent" />
    </div>
  );
}
// ===== [END SECTION] =====
