// ===== [SECTION: COMPONENTS / ui / VajraMark] =====
import React, { useId } from "react";

interface VajraMarkProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function VajraMark({
  size = 28,
  showWordmark = false,
  className = "",
}: VajraMarkProps) {
  const gradId = useId();

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="VAJRA Logo"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="27.5"
            y1="6"
            x2="14.5"
            y2="27.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        {/* Left crisp facet */}
        <path d="M4.5 6H10.8L15.5 16.8L12.3 23.2L4.5 6Z" fill="#F8FAFC" />
        {/* Right precision prism facet */}
        <path
          d="M21.2 6H27.5L16.8 27.4L14.5 22.8L21.2 6Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      {showWordmark && (
        <span className="text-base font-semibold tracking-[0.22em] text-white">
          VAJRA
        </span>
      )}
    </span>
  );
}
// ===== [END SECTION] =====