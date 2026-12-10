// ===== [SECTION: COMPONENTS / ui / VajraLogo] =====
import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface VajraLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 22, text: "text-sm tracking-[0.22em]" },
  md: { icon: 26, text: "text-[15px] tracking-[0.24em]" },
  lg: { icon: 36, text: "text-xl tracking-[0.26em]" },
};

export function VajraLogo({
  size = "md",
  showText = true,
  className,
}: VajraLogoProps) {
  const gradId = useId();
  const cfg = SIZE_MAP[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={cfg.icon}
        height={cfg.icon}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="27.5"
            y1="5.5"
            x2="14"
            y2="27.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        {/* Crisp split-prism V mark */}
        <path d="M4.5 6H10.6L15.4 16.8L12.2 23.2L4.5 6Z" fill="#F8FAFC" />
        <path
          d="M21.4 6H27.5L16.7 27.4L14.4 22.8L21.4 6Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      {showText && (
        <span className={cn("font-display font-semibold text-white", cfg.text)}>
          VAJRA
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====