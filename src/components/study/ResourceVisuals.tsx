import React from "react";
const PAL: Record<string, { p: string; b: string }> = {
  Physics: { p: "#38BDF8", b: "PHY" },
  Chemistry: { p: "#34D399", b: "CHEM" },
  Mathematics: { p: "#A78BFA", b: "MATH" },
  "Strategy & Mentorship": { p: "#F59E0B", b: "MENTOR" },
  "All-Rounder": { p: "#22D3EE", b: "JEE" },
};
function getIni(name: string): string {
  const parts = name.replace(/\(.*?\)|Sir|Dr\.|Prof\./gi, "").trim().split(/\s+/).filter(Boolean);
  if (parts.length > 1) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0] || "VJ").slice(0, 2).toUpperCase();
}
export function EducatorPortraitBadge({ name, subject, size = "md" }: { name: string; subject: string; size?: "sm" | "md" | "lg" }) {
  const pal = PAL[subject] || PAL.Physics;
  const dim = size === "lg" ? 64 : size === "sm" ? 42 : 52;
  return (
    <svg width={dim} height={dim} viewBox="0 0 64 64" fill="none" className="shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#0A1020" stroke={pal.p} strokeWidth="2.2" />
      <circle cx="32" cy="32" r="24" fill={pal.p} fillOpacity="0.14" />
      <text x="32" y="36" textAnchor="middle" fill="#F8FAFC" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="16">{getIni(name)}</text>
      <rect x="17" y="48" width="30" height="11" rx="5.5" fill="#060A15" stroke={pal.p} strokeWidth="1.2" />
      <text x="32" y="55.8" textAnchor="middle" fill={pal.p} fontFamily="monospace" fontWeight="700" fontSize="7">{pal.b}</text>
    </svg>
  );
}
export function BookCoverArtwork({ title, author, subject }: { title: string; author: string; subject: string }) {
  const pal = PAL[subject] || PAL.Physics;
  return (
    <svg width="56" height="72" viewBox="0 0 56 72" fill="none" className="shrink-0" aria-hidden="true">
      <rect x="4" y="2" width="48" height="68" rx="6" fill="#0B1326" stroke={pal.p} strokeWidth="1.8" />
      <rect x="4" y="2" width="8" height="68" rx="3" fill={pal.p} fillOpacity="0.32" />
      <rect x="16" y="9" width="31" height="10" rx="3" fill={pal.p} fillOpacity="0.18" />
      <text x="31.5" y="16" textAnchor="middle" fill={pal.p} fontFamily="monospace" fontWeight="700" fontSize="6.5">{pal.b}</text>
      <polygon points="31.5,25 40,33.5 31.5,42 23,33.5" stroke={pal.p} strokeOpacity="0.7" strokeWidth="1.3" fill={pal.p} fillOpacity="0.12" />
      <text x="31.5" y="55" textAnchor="middle" fill="#E2E8F0" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="6.2">{title.slice(0, 11)}</text>
      <text x="31.5" y="63" textAnchor="middle" fill="#94A3B8" fontFamily="monospace" fontSize="5.4">{author.split(" ")[0].slice(0, 10)}</text>
    </svg>
  );
}
