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
  const rawId = useId();
  const gradId = "vjr_" + rawId.replace(/[^a-zA-Z0-9]/g, "");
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
          <linearGradient id={gradId} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="32" height="32" rx="10" fill="#0B1222" stroke={`url(#${gradId})`} strokeWidth="1.6" />
        <path d="M9.5 10.5H14.6L18 18.8L21.4 10.5H26.5L19.9 26.2H16.1L9.5 10.5Z" fill={`url(#${gradId})`} />
        <circle cx="18" cy="9.5" r="1.5" fill="#F8FAFC" />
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