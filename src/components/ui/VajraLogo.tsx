/* eslint-disable @next/next/no-img-element */
// ===== [SECTION: UI / VajraLogo] =====
import React from "react";
import { cn } from "@/lib/utils";

interface VajraLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "dark" | "light" | "auto";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: "text-base tracking-tight", src: "/images/logo-transparent-256.png" },
  md: { icon: 34, text: "text-lg tracking-tight", src: "/images/logo-transparent-256.png" },
  lg: { icon: 46, text: "text-2xl tracking-tight", src: "/images/logo-transparent.png" },
};

export function VajraLogo({
  size = "md",
  showText = true,
  variant = "dark",
  className,
}: VajraLogoProps) {
  const cfg = SIZE_MAP[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <img
        src={cfg.src}
        alt="VAJRA"
        width={cfg.icon}
        height={cfg.icon}
        className="shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
      />

      {showText && (
        <span
          className={cn(
            "font-display font-extrabold",
            variant === "light"
              ? "text-slate-950"
              : variant === "auto"
              ? "text-slate-950 dark:text-white"
              : "text-white",
            cfg.text
          )}
        >
          VAJRA
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====