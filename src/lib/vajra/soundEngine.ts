export type VajraChimeType = "correct" | "wrong" | "badge" | "click" | "levelup";

const SOUND_KEY = "vajra_sound_enabled";
const SIZE_KEY = "vajra_font_size";
const MOTION_KEY = "vajra_ambient_motion";

let sharedCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(SOUND_KEY) !== "false";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SOUND_KEY, enabled ? "true" : "false");
    window.dispatchEvent(new Event("vajra-prefs-updated"));
  } catch {}
}

export function getFontSizePref(): "compact" | "standard" | "comfortable" {
  if (typeof window === "undefined") return "standard";
  try {
    const v = localStorage.getItem(SIZE_KEY);
    if (v === "compact" || v === "standard" || v === "comfortable") return v;
  } catch {}
  return "standard";
}

export function setFontSizePref(size: "compact" | "standard" | "comfortable"): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SIZE_KEY, size);
    document.documentElement.dataset.size = size;
    window.dispatchEvent(new Event("vajra-prefs-updated"));
  } catch {}
}

export function getAmbientMotionPref(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(MOTION_KEY) !== "false";
  } catch {
    return true;
  }
}

export function setAmbientMotionPref(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(MOTION_KEY, enabled ? "true" : "false");
    document.documentElement.dataset.motion = enabled ? "live" : "reduced";
    window.dispatchEvent(new Event("vajra-prefs-updated"));
  } catch {}
}

export function playVajraChime(type: VajraChimeType = "click"): void {
  if (typeof window === "undefined" || !isSoundEnabled()) return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!sharedCtx) sharedCtx = new Ctx();
    if (sharedCtx.state === "suspended") void sharedCtx.resume();
    const now = sharedCtx.currentTime;
    const osc = sharedCtx.createOscillator();
    const gain = sharedCtx.createGain();
    osc.connect(gain);
    gain.connect(sharedCtx.destination);

    if (type === "correct") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === "badge" || type === "levelup") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(783.99, now + 0.1);
      osc.frequency.setValueAtTime(1046.5, now + 0.2);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else if (type === "wrong") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(640, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  } catch {}
}
