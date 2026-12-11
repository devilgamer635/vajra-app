// ===== [SECTION: COMPONENTS / VajraLogo] =====
"use client";

import React from "react";

interface VajraLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function VajraLogo({
  size = 32,
  showWordmark = false,
  className = "",
}: VajraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        style={{ width: size, height: size }}
        className="relative inline-flex shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-[#101C36] via-[#0B1224] to-[#080C18] shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] transition-transform duration-200 group-hover:scale-105"
      >
        <svg
          viewBox="0 0 48 48"
          width={Math.round(size * 0.78)}
          height={Math.round(size * 0.78)}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vajraCoreGrad" x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
            <linearGradient id="vajraSparkGrad" x1="24" y1="4" x2="24" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>

          {/* Central diamond-spindle axis */}
          <polygon
            points="24,6 28,24 24,42 20,24"
            fill="url(#vajraCoreGrad)"
            opacity="0.95"
          />

          {/* Upper twin prongs */}
          <path
            d="M24 14 C16 10, 10 13, 9 20 C13 18, 17 19, 21 22"
            stroke="url(#vajraSparkGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 14 C32 10, 38 13, 39 20 C35 18, 31 19, 27 22"
            stroke="url(#vajraSparkGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Lower twin prongs */}
          <path
            d="M24 34 C16 38, 10 35, 9 28 C13 30, 17 29, 21 26"
            stroke="url(#vajraSparkGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 34 C32 38, 38 35, 39 28 C35 30, 31 29, 27 26"
            stroke="url(#vajraSparkGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center energy node */}
          <circle cx="24" cy="24" r="3.2" fill="#090E1C" stroke="#E0F2FE" strokeWidth="1.8" />
        </svg>
      </span>

      {showWordmark && (
        <span className="flex items-baseline gap-1.5 leading-none">
          <span className="font-display text-base sm:text-lg font-extrabold tracking-wider bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent">
            VAJRA
          </span>
          <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-cyan-300">
            JEE
          </span>
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====
