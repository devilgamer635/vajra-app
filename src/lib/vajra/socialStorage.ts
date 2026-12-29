// ===== [SECTION: LIB / VIRTUS / socialStorage] =====
export interface VajraFriend {
  id: string;
  vajraId: string;
  name: string;
  addedAt: string;
}

export interface VajraGroup {
  id: string;
  name: string;
  topic: string;
  members: string[];
}

export interface VajraChatMessage {
  id: string;
  channelId: string;
  senderName: string;
  senderVajraId: string;
  text: string;
  imageDataUrl?: string;
  timestamp: string;
}

export interface LocalUserPrefs {
  displayName: string;
  coachingName: string;
  studentClass: string;
  avatarDataUrl: string;
  vajraId: string;
  dailyGoal: number;
  extraFocusMinutes: number;
  friends: VajraFriend[];
  groups: VajraGroup[];
  messages: VajraChatMessage[];
}

const STORAGE_KEY = "vajra_social_state_v3";

export function makeUniqueVajraId(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const num = String((hash % 900000) + 100000);
  return "VJR-" + num;
}

export function loadSocialState(fallbackName: string, userSeed: string): LocalUserPrefs {
  const defaultState: LocalUserPrefs = {
    displayName: fallbackName || "Student",
    coachingName: "",
    studentClass: "12th",
    avatarDataUrl: "",
    vajraId: makeUniqueVajraId(userSeed || fallbackName || "VIRTUS"),
    dailyGoal: 20,
    extraFocusMinutes: 0,
    friends: [],
    groups: [
      {
        id: "room-jee-doubts",
        name: "JEE Doubts & Tough Qs",
        topic: "Discuss shared tough questions & approaches",
        members: ["Public Study Room"],
      },
    ],
    messages: [],
  };

  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("vajra_social_state_v2");
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<LocalUserPrefs>;
    return {
      ...defaultState,
      ...parsed,
      friends: Array.isArray(parsed.friends) ? parsed.friends : [],
      groups:
        Array.isArray(parsed.groups) && parsed.groups.length > 0
          ? parsed.groups
          : defaultState.groups,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    };
  } catch {
    return defaultState;
  }
}

export function saveSocialState(state: LocalUserPrefs) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event("VIRTUS-social-updated"));
  } catch {
    // ignore storage quota errors
  }
}
// ===== [END SECTION] =====

