"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Moon, Palette, Sparkles, Sun, Type, Volume2, VolumeX } from "lucide-react";
import { useTheme, type ThemeMode } from "@/components/layout/ThemeProvider";
import {
  getAmbientMotionPref,
  getFontSizePref,
  isSoundEnabled,
  playVajraChime,
  setAmbientMotionPref,
  setFontSizePref,
  setSoundEnabled,
} from "@/lib/vajra/soundEngine";

export function AppearanceSoundCard() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [soundOn, setSoundOn] = useState(true);
  const [fontSize, setFontSize] = useState<"compact" | "standard" | "comfortable">("standard");
  const [liveMotion, setLiveMotion] = useState(true);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
    const fs = getFontSizePref();
    setFontSize(fs);
    document.documentElement.dataset.size = fs;
    const mot = getAmbientMotionPref();
    setLiveMotion(mot);
    document.documentElement.dataset.motion = mot ? "live" : "reduced";
  }, []);

  const themes: Array<{ id: ThemeMode; label: string; desc: string; icon: React.ReactNode }> = [
    { id: "dark", label: "Dark Mode", desc: "Obsidian night studio", icon: <Moon className="h-4 w-4" /> },
    { id: "light", label: "Light Mode", desc: "Minimal crisp daylight", icon: <Sun className="h-4 w-4" /> },
    { id: "system", label: "Auto / System", desc: "Matches device OS", icon: <Monitor className="h-4 w-4" /> },
  ];

  const handleThemePick = (mode: ThemeMode) => {
    setTheme(mode);
    playVajraChime("click");
  };

  const handleSoundToggle = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playVajraChime("correct");
  };

  const handleSizePick = (s: "compact" | "standard" | "comfortable") => {
    setFontSize(s);
    setFontSizePref(s);
    playVajraChime("click");
  };

  const handleMotionToggle = () => {
    const next = !liveMotion;
    setLiveMotion(next);
    setAmbientMotionPref(next);
    playVajraChime("click");
  };

  return (
    <section
      id="appearance"
      className="scroll-mt-20 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-cyan-400" />
          <h2 className="font-display text-base sm:text-lg font-bold text-white">
            Appearance, Theme &amp; Audio Experience
          </h2>
        </div>
        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
          Active: {resolvedTheme === "dark" ? "Dark Theme" : "Light Theme"}
        </span>
      </div>

      {/* App-Wide Theme Mode Selector */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-slate-300">
          Global App Theme (adapts every page, card, chart &amp; modal)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {themes.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleThemePick(t.id)}
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-sky-400 bg-sky-500/15 text-white ring-1 ring-sky-400/40"
                    : "border-slate-800 bg-black/50 text-slate-300 hover:border-slate-600"
                }`}
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${active ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>
                  {t.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-tight">{t.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{t.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sound Effects, Live Ambient Motion & Reading Text Size */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        <button
          type="button"
          onClick={handleSoundToggle}
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-black/40 p-3.5 text-left transition hover:border-sky-400/40"
        >
          <div className="flex items-center gap-2.5">
            {soundOn ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-slate-500" />}
            <div>
              <div className="text-xs font-bold text-white">Interactive Sound FX</div>
              <div className="text-[11px] text-slate-400">Chimes on solve &amp; badges</div>
            </div>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${soundOn ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>
            {soundOn ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleMotionToggle}
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-black/40 p-3.5 text-left transition hover:border-sky-400/40"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className={`h-4 w-4 ${liveMotion ? "text-sky-400" : "text-slate-500"}`} />
            <div>
              <div className="text-xs font-bold text-white">Live Ambient Glow</div>
              <div className="text-[11px] text-slate-400">Animated background motion</div>
            </div>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${liveMotion ? "bg-sky-500/20 text-sky-300" : "bg-slate-800 text-slate-400"}`}>
            {liveMotion ? "LIVE" : "STATIC"}
          </span>
        </button>

        <div className="rounded-xl border border-slate-800 bg-black/40 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-white mb-2">
            <Type className="h-3.5 w-3.5 text-indigo-400" />
            <span>Reading Text Scale</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {(["compact", "standard", "comfortable"] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => handleSizePick(sz)}
                className={`rounded-lg py-1 text-[11px] font-semibold capitalize transition ${
                  fontSize === sz ? "bg-sky-500 text-slate-950" : "bg-slate-800/80 text-slate-300 hover:text-white"
                }`}
              >
                {sz === "comfortable" ? "Large" : sz}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
