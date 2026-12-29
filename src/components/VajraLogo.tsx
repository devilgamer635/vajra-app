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
  sm: { icon: 28, text: "text-base tracking-tight" },
  md: { icon: 34, text: "text-lg tracking-tight" },
  lg: { icon: 46, text: "text-2xl tracking-tight" },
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
      {variant === "auto" ? (
        <>
          <img
            src="/images/VIRTUS-logo-black.png"
            alt="VIRTUS"
            width={cfg.icon}
            height={cfg.icon}
            className="block dark:hidden shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <img
            src="/images/VIRTUS-logo-white.png"
            alt="VIRTUS"
            width={cfg.icon}
            height={cfg.icon}
            className="hidden dark:block shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </>
      ) : (
        <img
          src={
            variant === "light"
              ? "/images/VIRTUS-logo-black.png"
              : "/images/VIRTUS-logo-white.png"
          }
          alt="VIRTUS"
          width={cfg.icon}
          height={cfg.icon}
          className="shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
        />
      )}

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
          VIRTUS
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====
