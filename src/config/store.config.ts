export type StoreItemCategory = "powerup" | "frame" | "title" | "accent";

export interface StoreItem {
  id: string;
  name: string;
  category: StoreItemCategory;
  price: number;
  description: string;
  badgeText?: string;
  ringClass?: string;
  titleClass?: string;
  swatchHex?: string;
  maxStack?: number;
}

export interface UserStoreState {
  owned: string[];
  equippedFrame: string;
  equippedTitle: string;
  equippedAccent: string;
  streakFreezes: number;
}

export const DEFAULT_STORE_STATE: UserStoreState = {
  owned: ["frame_default", "title_none", "accent_cyan"],
  equippedFrame: "frame_default",
  equippedTitle: "title_none",
  equippedAccent: "accent_cyan",
  streakFreezes: 0,
};

export const STORE_ITEMS: StoreItem[] = [
  // Power-Ups
  {
    id: "streak_freeze",
    name: "Streak Freeze",
    category: "powerup",
    price: 40,
    maxStack: 5,
    description:
      "Automatically protects your daily streak if you miss 1 study day. Stack up to 5 freezes.",
    badgeText: "Auto-Active",
  },

  // Profile Frames (shown on Global Leaderboard & Store)
  {
    id: "frame_default",
    name: "Standard Glass",
    category: "frame",
    price: 0,
    description: "Clean default VAJRA avatar ring.",
    ringClass: "ring-1 ring-sky-400/35",
  },
  {
    id: "frame_cyan_pulse",
    name: "Cyber Cyan Halo",
    category: "frame",
    price: 60,
    description: "Luminous cyan halo ring displayed on the Global Leaderboard.",
    ringClass: "ring-2 ring-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.6)]",
  },
  {
    id: "frame_gold_prism",
    name: "Gold Prism Ring",
    category: "frame",
    price: 120,
    description: "Metallic gold ranker ring for consistent high scorers.",
    ringClass: "ring-2 ring-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.65)]",
  },
  {
    id: "frame_emerald_volt",
    name: "Emerald Volt Aura",
    category: "frame",
    price: 150,
    description: "High-accuracy emerald glow ring.",
    ringClass: "ring-2 ring-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.65)]",
  },
  {
    id: "frame_vajra_elite",
    name: "Vajra Crown Aura",
    category: "frame",
    price: 250,
    description: "Signature violet-gold elite halo reserved for top VAJRA grinders.",
    ringClass: "ring-2 ring-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.7)]",
  },

  // Rank Titles (shown next to your name on Leaderboard)
  {
    id: "title_none",
    name: "No Custom Title",
    category: "title",
    price: 0,
    description: "Display only your class and league tier.",
    badgeText: "",
  },
  {
    id: "title_physics_titan",
    name: "Physics Titan",
    category: "title",
    price: 50,
    description: "Mechanics & Electrodynamics specialist tag.",
    badgeText: "Physics Titan",
    titleClass: "border-cyan-400/45 bg-cyan-500/15 text-cyan-200",
  },
  {
    id: "title_chem_alchemist",
    name: "Chem Alchemist",
    category: "title",
    price: 50,
    description: "Organic mechanisms & NCERT exceptions master tag.",
    badgeText: "Chem Alchemist",
    titleClass: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  },
  {
    id: "title_calc_wizard",
    name: "Calculus Wizard",
    category: "title",
    price: 50,
    description: "King's Property & Differential Equations tag.",
    badgeText: "Calculus Wizard",
    titleClass: "border-indigo-400/45 bg-indigo-500/15 text-indigo-200",
  },
  {
    id: "title_99_hunter",
    name: "99%ile Hunter",
    category: "title",
    price: 80,
    description: "Locked in on JEE Main 99+ percentile.",
    badgeText: "99%ile Hunter",
    titleClass: "border-amber-400/50 bg-amber-500/15 text-amber-200",
  },
  {
    id: "title_air_500",
    name: "AIR Under 500",
    category: "title",
    price: 140,
    description: "IIT top-branch aspirant badge.",
    badgeText: "AIR < 500",
    titleClass: "border-rose-400/50 bg-rose-500/15 text-rose-200",
  },
  {
    id: "title_vajra_legend",
    name: "VAJRA Legend",
    category: "title",
    price: 220,
    description: "Ultimate hall-of-fame VAJRA scholar title.",
    badgeText: "VAJRA Legend",
    titleClass: "border-fuchsia-400/55 bg-fuchsia-500/20 text-fuchsia-200",
  },

  // Custom App Accent Themes
  {
    id: "accent_cyan",
    name: "VAJRA Cyber Cyan",
    category: "accent",
    price: 0,
    description: "Classic VAJRA deep obsidian with cyber-cyan ambient glow.",
    swatchHex: "#22d3ee",
  },
  {
    id: "accent_gold",
    name: "Royal Gold Obsidian",
    category: "accent",
    price: 75,
    description: "Warm championship gold ambient tint across all study rooms.",
    swatchHex: "#f59e0b",
  },
  {
    id: "accent_emerald",
    name: "Emerald Matrix",
    category: "accent",
    price: 75,
    description: "Crisp focus-friendly emerald backdrop glow.",
    swatchHex: "#10b981",
  },
  {
    id: "accent_violet",
    name: "Ultraviolet Nebula",
    category: "accent",
    price: 90,
    description: "Deep cosmic violet ambient accent.",
    swatchHex: "#a855f7",
  },
  {
    id: "accent_crimson",
    name: "Crimson Strike",
    category: "accent",
    price: 110,
    description: "High-intensity battle-mode crimson glow.",
    swatchHex: "#f43f5e",
  },
];

export function getStoreItem(id: string): StoreItem | undefined {
  return STORE_ITEMS.find((i) => i.id === id);
}

export function parseStoreMetadata(meta: unknown): UserStoreState {
  const raw = (meta && typeof meta === "object" ? meta : {}) as Record<string, unknown>;
  const ownedSet = new Set<string>(DEFAULT_STORE_STATE.owned);
  if (Array.isArray(raw.own)) {
    for (const id of raw.own) {
      if (typeof id === "string") ownedSet.add(id);
    }
  }
  const f = typeof raw.f === "string" && ownedSet.has(raw.f) ? raw.f : "frame_default";
  const t = typeof raw.t === "string" && ownedSet.has(raw.t) ? raw.t : "title_none";
  const a = typeof raw.a === "string" && ownedSet.has(raw.a) ? raw.a : "accent_cyan";
  const sf = typeof raw.sf === "number" && Number.isFinite(raw.sf) ? Math.max(0, Math.min(5, Math.floor(raw.sf))) : 0;

  return {
    owned: Array.from(ownedSet),
    equippedFrame: f,
    equippedTitle: t,
    equippedAccent: a,
    streakFreezes: sf,
  };
}

export function packStoreMetadata(state: UserStoreState) {
  return {
    own: state.owned.filter((id) => !DEFAULT_STORE_STATE.owned.includes(id)),
    f: state.equippedFrame,
    t: state.equippedTitle,
    a: state.equippedAccent,
    sf: state.streakFreezes,
  };
}
