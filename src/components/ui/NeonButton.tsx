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
    "bg-gradient-to-r from-vajra-cyan/25 via-vajra-blue/25 to-vajra-violet/30 text-white shadow-neon-cyan hover:from-vajra-cyan/35 hover:to-vajra-violet/45 vajra-prism-border",
  secondary:
    "bg-vajra-surface text-vajra-ice hover:bg-vajra-surfaceHover border border-vajra-ice/15 hover:border-vajra-cyan/40",
  success:
    "bg-gradient-to-r from-vajra-green/20 to-vajra-cyan/20 text-vajra-green border border-vajra-green/40 shadow-neon-green hover:bg-vajra-green/30",
  danger:
    "bg-red-500/15 text-red-200 border border-red-500/40 hover:bg-red-500/25",
  ghost:
    "bg-white/[0.03] text-vajra-ice/80 hover:text-white hover:bg-white/[0.08] border border-white/10",
};

const sizeStyles = {
  sm: "px-3.5 py-2 text-xs sm:text-sm rounded-xl",
  md: "px-5 py-3 text-sm sm:text-base rounded-2xl",
  lg: "px-6 py-3.5 text-base font-semibold rounded-2xl",
};

/** Card-styled interactive button with prism edges, glow, and tactile micro-animation */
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
      whileHover={disabled ? undefined : { y: -1.5, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
      disabled={disabled}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vajra-cyan disabled:cursor-not-allowed disabled:opacity-45",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:animate-prism-shimmer"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
// ===== [END SECTION] =====
