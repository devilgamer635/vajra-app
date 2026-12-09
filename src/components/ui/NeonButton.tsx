// ===== [SECTION: UI / NeonButton] =====
"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const variantStyles = {
  primary:
    "bg-sky-500/20 text-white border border-sky-400/45 hover:bg-sky-500/30 hover:border-sky-300/60",
  secondary:
    "bg-slate-900/80 text-slate-100 hover:bg-slate-800/90 border border-slate-700/80 hover:border-sky-400/40",
  success:
    "bg-emerald-500/15 text-emerald-200 border border-emerald-400/40 hover:bg-emerald-500/25",
  danger:
    "bg-red-500/15 text-red-200 border border-red-500/40 hover:bg-red-500/25",
  ghost:
    "bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/10",
};

const sizeStyles = {
  sm: "px-3.5 py-2 text-xs sm:text-sm rounded-xl",
  md: "px-5 py-2.5 text-sm sm:text-base rounded-xl",
  lg: "px-6 py-3 text-sm sm:text-base font-semibold rounded-xl",
};

export function NeonButton({
  variant = "primary",
  size = "md",
  className,
  disabled,
  children,
  ...props
}: NeonButtonProps) {
  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.12 }}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-45",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
// ===== [END SECTION] =====