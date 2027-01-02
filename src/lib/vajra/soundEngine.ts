export type VajraChimeType =
  | "correct"
  | "wrong"
  | "badge"
  | "click"
  | "levelup"
  | "message"
  | "send"
  | "gem"
  | "flip";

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

function playTone(
  ctx: AudioContext,
  freqStart: number,
  freqEnd: number,
  startOffset: number,
  duration: number,
  wave: OscillatorType = "sine",
  peakGain = 0.065
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playVajraChime(type: VajraChimeType = "click"): void {
  if (typeof window === "undefined" || !isSoundEnabled()) return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!sharedCtx) sharedCtx = new Ctx();
    if (sharedCtx.state === "suspended") void sharedCtx.resume();
    const ctx = sharedCtx;

    if (type === "correct") {
      playTone(ctx, 523.25, 523.25, 0, 0.14, "triangle", 0.07);
      playTone(ctx, 659.25, 783.99, 0.07, 0.22, "sine", 0.075);
    } else if (type === "wrong") {
      playTone(ctx, 240, 175, 0, 0.18, "triangle", 0.065);
    } else if (type === "badge" || type === "levelup") {
      playTone(ctx, 523.25, 523.25, 0, 0.12, "triangle", 0.065);
      playTone(ctx, 659.25, 659.25, 0.08, 0.14, "triangle", 0.07);
      playTone(ctx, 783.99, 1046.5, 0.16, 0.28, "sine", 0.08);
    } else if (type === "gem") {
      playTone(ctx, 880, 1174.66, 0, 0.12, "sine", 0.055);
      playTone(ctx, 1318.5, 1567.98, 0.07, 0.2, "sine", 0.055);
    } else if (type === "message") {
      playTone(ctx, 660, 880, 0, 0.11, "sine", 0.06);
      playTone(ctx, 880, 990, 0.1, 0.16, "sine", 0.05);
    } else if (type === "send") {
      playTone(ctx, 420, 680, 0, 0.09, "sine", 0.045);
    } else if (type === "flip") {
      playTone(ctx, 320, 460, 0, 0.06, "triangle", 0.035);
    } else {
      playTone(ctx, 540, 620, 0, 0.055, "sine", 0.035);
    }
  } catch {}
}
