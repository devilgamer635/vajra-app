// ===== [SECTION: COMPONENTS / ui / VajraLogo] =====
import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface VajraLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 24, text: "text-base tracking-tight" },
  md: { icon: 28, text: "text-lg tracking-tight" },
  lg: { icon: 38, text: "text-2xl tracking-tight" },
};

export function VajraLogo({
  size = "md",
  showText = true,
  className,
}: VajraLogoProps) {
  const gradId = useId();
  const cfg = SIZE_MAP[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <svg
        width={cfg.icon}
        height={cfg.icon}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="32" height="32" rx="10" fill="#0D1424" stroke="url(#{gradId})" strokeWidth="1.5" />
        <path
          d="M10.5 10.5L18 26.5L25.5 10.5H20.8L18 17.2L15.2 10.5H10.5Z"
          fill="url(#{gradId})"
        />
        <circle cx="18" cy="10.2" r="1.6" fill="#F8FAFC" />
      </svg>

      {showText && (
        <span className={cn("font-display font-bold text-white", cfg.text)}>
          Vajra
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====