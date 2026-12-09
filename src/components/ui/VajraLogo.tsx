// ===== [SECTION: UI / VajraLogo] =====
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface VajraLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function VajraLogo({ size = "md", showText = true, className }: VajraLogoProps) {
  const iconDim = size === "sm" ? 26 : size === "lg" ? 42 : 30;
  const textClass =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vajraAcademic" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>

        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="14"
          fill="#0F172A"
          stroke="url(#vajraAcademic)"
          strokeWidth="2.5"
        />
        <polygon
          points="32,12 50,26 32,52 14,26"
          fill="rgba(56, 189, 248, 0.1)"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="34,19 24,33 31,33 28,45 40,30 33,30" fill="#F8FAFC" />
      </svg>

      {showText && (
        <span
          className={cn(
            "font-display font-bold tracking-[0.18em] text-white",
            textClass
          )}
        >
          VAJRA
        </span>
      )}
    </div>
  );
}
// ===== [END SECTION] =====