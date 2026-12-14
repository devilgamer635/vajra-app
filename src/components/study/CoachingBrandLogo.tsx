import React from "react";
import type { CoachingInstitute } from "@/config/coaching.config";
export function CoachingBrandLogo({ item, size = "md" }: { item: CoachingInstitute; size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? 64 : size === "sm" ? 42 : 52;
  const tag = (item.shortTag || item.name.slice(0, 4)).toUpperCase();
  const fs = tag.length <= 2 ? 17 : tag.length <= 4 ? 13 : tag.length <= 6 ? 10.5 : 9;
  return (
    <svg width={dim} height={dim} viewBox="0 0 64 64" fill="none" className="shrink-0" aria-label={item.name}>
      <rect x="3" y="3" width="58" height="58" rx="16" fill="#0A1020" stroke={item.logoColor} strokeWidth="2.4" />
      <rect x="7.5" y="7.5" width="49" height="49" rx="12" fill={item.logoColor} fillOpacity="0.12" stroke={item.logoColor} strokeOpacity="0.25" strokeWidth="1" />
      <rect x="20" y="12" width="24" height="3.2" rx="1.6" fill={item.logoAccent} fillOpacity="0.85" />
      <text x="32" y="36.5" textAnchor="middle" fill="#F8FAFC" fontFamily="Sora, sans-serif" fontWeight="800" fontSize={fs}>{tag.slice(0, 8)}</text>
      <text x="32" y="49" textAnchor="middle" fill={item.logoColor} fontFamily="monospace" fontWeight="700" fontSize="8.5">EST. {item.established}</text>
    </svg>
  );
}
