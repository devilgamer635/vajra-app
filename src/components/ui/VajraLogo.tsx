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
  const iconDim = size === "sm" ? 26 : size === "lg" ? 48 : 32;
  const textClass =
    size === "sm" ? "text-lg" : size === "lg" ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Faceted diamond enclosing a glowing thunderbolt */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(0,229,255,0.55)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vajraPrism" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="52%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#FF3DCB" />
          </linearGradient>
          <linearGradient id="vajraCore" x1="20" y1="12" x2="44" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6F7FF" />
            <stop offset="55%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Outer Diamond Facet */}
        <polygon
          points="32,3 59,24 32,61 5,24"
          fill="rgba(14,21,48,0.85)"
          stroke="url(#vajraPrism)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Crown Facet Lines */}
        <polyline
          points="5,24 21,24 32,3 43,24 59,24"
          stroke="rgba(230,247,255,0.35)"
          strokeWidth="1.4"
          fill="none"
        />
        <line x1="21" y1="24" x2="32" y2="61" stroke="rgba(0,229,255,0.28)" strokeWidth="1.2" />
        <line x1="43" y1="24" x2="32" y2="61" stroke="rgba(139,92,246,0.28)" strokeWidth="1.2" />

        {/* Central Lightning Strike (Vajra Bolt) */}
        <polygon
          points="35,13 21,34 31,34 27,51 43,29 33,29"
          fill="url(#vajraCore)"
        />
      </svg>

      {showText && (
        <span
          className={cn(
            "font-display font-extrabold tracking-[0.22em] bg-gradient-to-r from-vajra-ice via-vajra-cyan to-vajra-violet bg-clip-text text-transparent",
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