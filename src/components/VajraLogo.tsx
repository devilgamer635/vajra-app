// ===== [SECTION: UI / VajraLogo] =====
import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface VajraLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 26, text: "text-base tracking-tight" },
  md: { icon: 30, text: "text-lg tracking-tight" },
  lg: { icon: 40, text: "text-2xl tracking-tight" },
};

export function VajraLogo({
  size = "md",
  showText = true,
  className,
}: VajraLogoProps) {
  const rawId = useId();
  const gradId = "vjr_" + rawId.replace(/[^a-zA-Z0-9]/g, "");
  const glowId = "vjr_glow_" + rawId.replace(/[^a-zA-Z0-9]/g, "");
  const cfg = SIZE_MAP[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <svg
        width={cfg.icon}
        height={cfg.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id={glowId} x1="12" y1="8" x2="28" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>
        </defs>
        {/* Outer faceted shield */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="11"
          fill="#070C18"
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
        />
        {/* Inner diamond frame */}
        <path
          d="M20 6L33 20L20 34L7 20L20 6Z"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        {/* Vajra V-bolt emblem */}
        <path
          d="M11 11.5H16.2L20 21.2L23.8 11.5H29L21.8 29.5H18.2L11 11.5Z"
          fill={`url(#${gradId})`}
        />
        {/* Top crown spark */}
        <path
          d="M20 7.5L22.3 11L20 14.5L17.7 11L20 7.5Z"
          fill={`url(#${glowId})`}
        />
      </svg>

      {showText && (
        <span className={cn("font-display font-extrabold text-white", cfg.text)}>
          VAJRA
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====
