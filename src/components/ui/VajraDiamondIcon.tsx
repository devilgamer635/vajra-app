// ===== [SECTION: UI / VajraDiamondIcon] =====
import React from "react";
import { cn } from "@/lib/utils";

interface VajraDiamondIconProps {
  className?: string;
}

export function VajraDiamondIcon({ className }: VajraDiamondIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0", className)}
    >
      <defs>
        <linearGradient id="vajraDiamondOuter" x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="52%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="vajraDiamondCore" x1="8" y1="6" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {/* Outer faceted VIRTUS crystal */}
      <polygon
        points="14,2 24,10 14,26 4,10"
        fill="url(#vajraDiamondCore)"
        stroke="url(#vajraDiamondOuter)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Top crown facet */}
      <polyline
        points="4,10 14,12.5 24,10"
        stroke="#BAE6FD"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Central axis */}
      <line
        x1="14"
        y1="2.5"
        x2="14"
        y2="25.5"
        stroke="#FDE68A"
        strokeOpacity="0.7"
        strokeWidth="1.15"
      />
    </svg>
  );
}
// ===== [END SECTION] =====
