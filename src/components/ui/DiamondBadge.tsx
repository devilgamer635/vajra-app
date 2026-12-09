// ===== [SECTION: UI / DiamondBadge] =====
"use client";

import React from "react";
import { RANK_TIERS } from "@/config/gems.config";
import { cn } from "@/lib/utils";

interface DiamondBadgeProps {
  tierId: string;
  size?: "sm" | "md";
  className?: string;
}

export function DiamondBadge({ tierId, size = "md", className }: DiamondBadgeProps) {
  const tier = RANK_TIERS.find((t) => t.id === tierId) ?? RANK_TIERS[0];

  return (
    <span
      style={{
        borderColor: `${tier.color}66`,
        boxShadow: `0 0 16px -4px ${tier.glow}`,
        color: tier.color,
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border bg-slate-950/75 font-display font-semibold tracking-wider uppercase backdrop-blur-md",
        size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        className
      )}
    >
      {/* Faceted mini diamond icon */}
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <polygon points="8,1 15,6 8,15 1,6" fill={tier.color} fillOpacity="0.35" stroke={tier.color} strokeWidth="1.4" />
      </svg>
      {tier.name}
    </span>
  );
}
// ===== [END SECTION] =====