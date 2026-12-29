// ===== [SECTION: CONFIG / theme.config] =====
export const THEME_CONFIG = {
  appName: "VIRTUS",
  slogan: "Forged under pressure. Cut to perfection.",
  tagline: "Unbreakable. Brilliant. Yours.",
  footerText: "Made in India",
  colors: {
    bgStart: "#050810",
    bgEnd: "#0E1530",
    cyan: "#00E5FF",
    violet: "#8B5CF6",
    blue: "#3B82F6",
    pink: "#FF3DCB",
    green: "#22FF88",
    amber: "#FFB020",
    ice: "#E6F7FF",
  },
  paletteColors: {
    notVisited: { bg: "#1E293B", border: "#475569", text: "#94A3B8", label: "Not Visited" },
    notAnswered: { bg: "rgba(239,68,68,0.2)", border: "#EF4444", text: "#FCA5A5", label: "Not Answered" },
    answered: { bg: "rgba(34,255,136,0.18)", border: "#22FF88", text: "#86EFAC", label: "Answered" },
    markedReview: { bg: "rgba(139,92,246,0.22)", border: "#8B5CF6", text: "#C4B5FD", label: "Marked for Review" },
    answeredMarked: { bg: "rgba(255,176,32,0.22)", border: "#FFB020", text: "#FDE68A", label: "Answered & Marked" },
  },
} as const;
// ===== [END SECTION] =====
