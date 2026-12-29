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

export function GlassCard({
  prismBorder = false,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className={cn(
        "group relative overflow-hidden rounded-2xl VIRTUS-glass transition-colors duration-200",
        prismBorder && "VIRTUS-prism-border",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
// ===== [END SECTION] =====
