// ===== [SECTION: CONFIG / tailwind.config] =====
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vajra: {
          bgStart: "var(--vajra-bg-start)",
          bgEnd: "var(--vajra-bg-end)",
          surface: "var(--vajra-surface)",
          surfaceHover: "var(--vajra-surface-hover)",
          cyan: "var(--vajra-cyan)",
          violet: "var(--vajra-violet)",
          blue: "var(--vajra-blue)",
          pink: "var(--vajra-pink)",
          green: "var(--vajra-green)",
          amber: "var(--vajra-amber)",
          ice: "var(--vajra-ice)",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        "neon-cyan": "0 0 24px -4px rgba(0, 229, 255, 0.35)",
        "neon-violet": "0 0 24px -4px rgba(139, 92, 246, 0.35)",
        "neon-pink": "0 0 24px -4px rgba(255, 61, 203, 0.35)",
        "neon-green": "0 0 24px -4px rgba(34, 255, 136, 0.35)",
        glass: "0 12px 40px -10px rgba(0, 0, 0, 0.65)",
      },
      keyframes: {
        prismShimmer: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "prism-shimmer": "prismShimmer 1.6s ease-in-out",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "float-slow": "floatSlow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
// ===== [END SECTION] =====