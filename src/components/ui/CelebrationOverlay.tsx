"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Trophy, Gem, X } from "lucide-react";
import type { CelebrationDetail } from "@/lib/study-vault/types";

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
}

const COLORS = ["#38bdf8", "#fbbf24", "#34d399", "#a78bfa", "#f472b6"];

export function CelebrationOverlay() {
  const [eventItem, setEventItem] = useState<CelebrationDetail | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const onCelebrate = (e: Event) => {
      const custom = e as CustomEvent<CelebrationDetail>;
      if (!custom.detail) return;
      setEventItem(custom.detail);
      const nextParticles: Particle[] = Array.from({ length: 28 }, (_, idx) => ({
        id: Date.now() + idx,
        left: Math.round((idx * 3.6 + ((idx * 17) % 11)) % 98),
        delay: Number(((idx % 7) * 0.08).toFixed(2)),
        duration: Number((1.4 + (idx % 5) * 0.25).toFixed(2)),
        size: idx % 2 === 0 ? 8 : 6,
        color: COLORS[idx % COLORS.length],
      }));
      setParticles(nextParticles);
    };

    window.addEventListener("virtus:celebrate", onCelebrate);
    return () => window.removeEventListener("virtus:celebrate", onCelebrate);
  }, []);

  useEffect(() => {
    if (!eventItem) return;
    const timer = setTimeout(() => {
      setEventItem(null);
      setParticles([]);
    }, 3600);
    return () => clearTimeout(timer);
  }, [eventItem]);

  if (!eventItem) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-16 px-4">
      {particles.map((p) => (
        <span
          key={p.id}
          className="virtus-popper-piece absolute -top-4 rounded-sm"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.4}px`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      <div className="pointer-events-auto relative flex max-w-md items-center gap-3.5 rounded-2xl border border-amber-400/50 bg-[#0b1324]/95 px-5 py-4 text-white shadow-2xl shadow-amber-500/20 backdrop-blur-md virtus-pop-in">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
          {eventItem.type === "gems" ? (
            <Gem className="h-5 w-5" />
          ) : eventItem.type === "chapter" ? (
            <Trophy className="h-5 w-5" />
          ) : (
            <Sparkles className="h-5 w-5" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-amber-200">{eventItem.title}</p>
          {eventItem.subtitle && (
            <p className="mt-0.5 text-xs text-slate-300">{eventItem.subtitle}</p>
          )}
          {typeof eventItem.gems === "number" && eventItem.gems > 0 && (
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              +{eventItem.gems} Gems Earned
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setEventItem(null);
            setParticles([]);
          }}
          aria-label="Close celebration"
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
