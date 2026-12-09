// ===== [SECTION: UI / GlassCard] =====
"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  prismBorder?: boolean;
  cutCorner?: boolean;
  shimmer?: boolean;
  glowColor?: "cyan" | "violet" | "pink" | "green" | "none";
  children: React.ReactNode;
}

const glowMap = {
  cyan: "hover:shadow-neon-cyan",
  violet: "hover:shadow-neon-violet",
  pink: "hover:shadow-neon-pink",
  green: "hover:shadow-neon-green",
  none: "",
};

export function GlassCard({
  prismBorder = true,
  cutCorner = false,
  shimmer = true,
  glowColor = "cyan",
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className={cn(
        "group relative overflow-hidden rounded-2xl vajra-glass transition-shadow duration-300",
        prismBorder && "vajra-prism-border",
        cutCorner && "vajra-cut-corner rounded-none",
        glowMap[glowColor],
        className
      )}
      {...props}
    >
      {/* Subtle prism shimmer sweep on hover */}
      {shimmer && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-vajra-ice/10 to-transparent group-hover:animate-prism-shimmer"
        />
      )}
      {children}
    </motion.div>
  );
}
// ===== [END SECTION] =====