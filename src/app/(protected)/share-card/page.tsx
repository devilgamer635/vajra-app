"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Download,
  Loader2,
  Palette,
  Share2,
  Smartphone,
  Sparkles,
  Square,
} from "lucide-react";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface CardData {
  name: string;
  vajraId: string;
  studentClass: string;
  coaching: string;
  gems: number;
  streak: number;
  longestStreak: number;
  weeklySolved: number;
  totalSolved: number;
  accuracyPct: number;
  testsGiven: number;
  chaptersMastered: number;
  focusedMinutes: number;
  globalRank: number;
  totalScholars: number;
  rankTitle: string;
  equippedAccent: string;
}

type CardThemeId = "cyber" | "gold" | "emerald" | "crimson";
type CardFormat = "story" | "square";

const CARD_THEMES: Record<
  CardThemeId,
  { label: string; bg1: string; bg2: string; accent: string; accent2: string; pillBg: string }
> = {
  cyber: {
    label: "VAJRA Cyber",
    bg1: "#050b18",
    bg2: "#0b1a36",
    accent: "#38bdf8",
    accent2: "#22d3ee",
    pillBg: "rgba(56, 189, 248, 0.16)",
  },
  gold: {
    label: "Royal Gold",
    bg1: "#110d05",
    bg2: "#241908",
    accent: "#fbbf24",
    accent2: "#f59e0b",
    pillBg: "rgba(251, 191, 36, 0.18)",
  },
  emerald: {
    label: "Emerald Pro",
    bg1: "#04110c",
    bg2: "#0a241b",
    accent: "#34d399",
    accent2: "#10b981",
    pillBg: "rgba(52, 211, 153, 0.16)",
  },
  crimson: {
    label: "Crimson Strike",
    bg1: "#13060b",
    bg2: "#280b16",
    accent: "#fb7185",
    accent2: "#f43f5e",
    pillBg: "rgba(244, 63, 94, 0.18)",
  },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function ShareProgressCardPage() {
  const [data, setData] = useState<CardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [themeId, setThemeId] = useState<CardThemeId>("cyber");
  const [format, setFormat] = useState<CardFormat>("story");
  const [sharedMsg, setSharedMsg] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/share-card", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: CardData | null) => {
        if (!active || !d) return;
        setData(d);
        if (d.equippedAccent === "accent_gold") setThemeId("gold");
        else if (d.equippedAccent === "accent_emerald") setThemeId("emerald");
        else if (d.equippedAccent === "accent_crimson") setThemeId("crimson");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !data) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = format === "story" ? 1920 : 1080;
    canvas.width = W;
    canvas.height = H;
    const t = CARD_THEMES[themeId];

    // Background Gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(1, t.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Ambient Radial Orbs
    const orb1 = ctx.createRadialGradient(180, 180, 20, 180, 180, 620);
    orb1.addColorStop(0, `${t.accent}33`);
    orb1.addColorStop(1, "transparent");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, W, H);

    const orb2 = ctx.createRadialGradient(W - 140, H - 220, 20, W - 140, H - 220, 580);
    orb2.addColorStop(0, `${t.accent2}2b`);
    orb2.addColorStop(1, "transparent");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, W, H);

    // Subtle Grid Lines
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    const padX = 82;
    const isStory = format === "story";
    let y = isStory ? 140 : 72;

    // Top Brand Strip
    ctx.fillStyle = t.accent;
    ctx.font = "800 32px Inter, system-ui, sans-serif";
    ctx.fillText("V A J R A", padX, y);
    ctx.fillStyle = "rgba(226, 232, 240, 0.7)";
    ctx.font = "600 22px Inter, system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("WEEKLY GRIND REPORT", W - padX, y);
    ctx.textAlign = "left";

    y += isStory ? 110 : 62;

    // Main Profile Hero Card
    const heroH = isStory ? 330 : 210;
    drawRoundedRect(ctx, padX, y, W - padX * 2, heroH, 36);
    ctx.fillStyle = "rgba(11, 17, 34, 0.82)";
    ctx.fill();
    ctx.strokeStyle = `${t.accent}66`;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Rank Pill inside Hero
    const rankLabel = `GLOBAL RANK #${data.globalRank} / ${data.totalScholars}`;
    drawRoundedRect(ctx, padX + 42, y + 36, 360, 48, 24);
    ctx.fillStyle = t.pillBg;
    ctx.fill();
    ctx.fillStyle = t.accent;
    ctx.font = "800 22px monospace";
    ctx.fillText(rankLabel, padX + 64, y + 68);

    // Student Name
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${isStory ? 62 : 50}px Inter, system-ui, sans-serif`;
    ctx.fillText(data.name.slice(0, 22), padX + 42, y + (isStory ? 168 : 138));

    // Sub-meta line
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 26px Inter, system-ui, sans-serif";
    const metaLine = `${data.vajraId}  \u00b7  Class ${data.studentClass}  \u00b7  ${data.coaching.slice(0, 22)}`;
    ctx.fillText(metaLine, padX + 42, y + (isStory ? 222 : 180));

    if (data.rankTitle && isStory) {
      drawRoundedRect(ctx, padX + 42, y + 248, 290, 46, 23);
      ctx.fillStyle = "rgba(251, 191, 36, 0.18)";
      ctx.fill();
      ctx.fillStyle = "#fde68a";
      ctx.font = "700 22px Inter, system-ui, sans-serif";
      ctx.fillText(`\u2605 ${data.rankTitle}`, padX + 66, y + 279);
    }

    y += heroH + (isStory ? 54 : 36);

    // 4 Stat Tiles (2x2 Grid)
    const gap = 30;
    const tileW = (W - padX * 2 - gap) / 2;
    const tileH = isStory ? 270 : 185;
    const metrics = [
      {
        label: "ACTIVE STREAK",
        value: `${data.streak} DAYS`,
        sub: `Best Streak: ${data.longestStreak}d`,
        color: "#fbbf24",
      },
      {
        label: "VAJRA GEMS",
        value: data.gems.toLocaleString("en-IN"),
        sub: "Verified Scholar Vault",
        color: "#22d3ee",
      },
      {
        label: "PYQS SOLVED",
        value: String(data.weeklySolved > 0 ? data.weeklySolved : data.totalSolved),
        sub: data.weeklySolved > 0 ? `This week (${data.totalSolved} total)` : "Lifetime Arena PYQs",
        color: "#38bdf8",
      },
      {
        label: "ACCURACY",
        value: data.accuracyPct > 0 ? `${data.accuracyPct}%` : "READY",
        sub: `${data.testsGiven} Mocks \u00b7 ${data.chaptersMastered}/87 Ch`,
        color: "#34d399",
      },
    ];

    metrics.forEach((m, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = padX + col * (tileW + gap);
      const ty = y + row * (tileH + gap);

      drawRoundedRect(ctx, tx, ty, tileW, tileH, 30);
      ctx.fillStyle = "rgba(11, 17, 34, 0.85)";
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 22px monospace";
      ctx.fillText(m.label, tx + 34, ty + (isStory ? 64 : 48));

      ctx.fillStyle = m.color;
      ctx.font = `800 ${isStory ? 68 : 54}px Inter, system-ui, sans-serif`;
      ctx.fillText(m.value, tx + 34, ty + (isStory ? 164 : 118));

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "500 22px Inter, system-ui, sans-serif";
      ctx.fillText(m.sub, tx + 34, ty + (isStory ? 220 : 158));
    });

    y += tileH * 2 + gap + (isStory ? 76 : 42);

    // Extra Highlight Strip in Story Mode
    if (isStory) {
      drawRoundedRect(ctx, padX, y, W - padX * 2, 180, 30);
      ctx.fillStyle = t.pillBg;
      ctx.fill();
      ctx.strokeStyle = `${t.accent}55`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 34px Inter, system-ui, sans-serif";
      ctx.fillText("Preparing for JEE 2027 on VAJRA", padX + 42, y + 78);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "500 25px Inter, system-ui, sans-serif";
      ctx.fillText(
        "Daily 5 Gauntlet \u00b7 Official PYQ Shifts \u00b7 Formula Sprint \u00b7 Live Squads",
        padX + 42,
        y + 130
      );
      y += 250;
    }

    // Bottom Callout / Invite Footer
    ctx.fillStyle = t.accent;
    ctx.font = "800 28px monospace";
    ctx.fillText("vajrajee.vercel.app", padX, H - (isStory ? 110 : 52));
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Inter, system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`Add me in Connect: ${data.vajraId}`, W - padX, H - (isStory ? 110 : 52));
    ctx.textAlign = "left";
  }, [data, themeId, format]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    playVajraChime("gem");
    const link = document.createElement("a");
    link.download = `vajra-progress-${format}-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setSharedMsg("Saved high-DPI PNG! Ready to post on WhatsApp Status or Instagram Story.");
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !data) return;
    playVajraChime("click");
    try {
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
      if (blob && navigator.share) {
        const file = new File([blob], "vajra-weekly-card.png", { type: "image/png" });
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            title: "My VAJRA Weekly Progress",
            text: `Ranked #${data.globalRank} on VAJRA! Add me with ID ${data.vajraId} at https://vajrajee.vercel.app`,
            files: [file],
          });
          setSharedMsg("Shared successfully!");
          return;
        }
      }
      handleDownload();
    } catch {
      handleDownload();
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-[11px] font-bold text-sky-300">
          <Sparkles className="h-3.5 w-3.5" /> 1080p HD Card Generator
        </span>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          1-Tap Shareable Weekly Progress Card
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          Generate a crisp dark-mode VAJRA stat card synced with your live Global Rank, Gems, Streak, and Accuracy—sized for WhatsApp Status and Instagram Stories.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-xs text-sky-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Syncing your live stats...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-sky-400" /> Aspect Ratio
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormat("story")}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                    format === "story"
                      ? "border-sky-400 bg-sky-500/20 text-sky-200"
                      : "border-slate-800 bg-[#070b17] text-slate-300"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Story (9:16)
                </button>
                <button
                  type="button"
                  onClick={() => setFormat("square")}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                    format === "square"
                      ? "border-sky-400 bg-sky-500/20 text-sky-200"
                      : "border-slate-800 bg-[#070b17] text-slate-300"
                  }`}
                >
                  <Square className="h-3.5 w-3.5" /> Post (1:1)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5 text-amber-400" /> Card Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setThemeId(id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      themeId === id
                        ? "border-sky-400 bg-sky-500/15 text-white"
                        : "border-slate-800 bg-[#070b17] text-slate-300"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: CARD_THEMES[id].accent }}
                    />
                    <span>{CARD_THEMES[id].label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => void handleShare()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-sm font-extrabold text-slate-950 hover:brightness-110"
              >
                <Share2 className="h-4 w-4" /> Share to WhatsApp / Story
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#070b17] py-2.5 text-xs font-bold text-slate-200 hover:border-sky-400"
              >
                <Download className="h-4 w-4" /> Download 1080p PNG
              </button>
            </div>

            {sharedMsg && (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200 flex items-center gap-1.5">
                <Check className="h-4 w-4 shrink-0" /> {sharedMsg}
              </div>
            )}
          </div>

          {/* Live HD Canvas Preview */}
          <div className="lg:col-span-7 flex justify-center rounded-2xl border border-slate-800 bg-[#070b17] p-4 sm:p-6">
            <canvas
              ref={canvasRef}
              className={`rounded-2xl border border-white/10 shadow-2xl ${
                format === "story" ? "max-h-[580px] w-auto" : "max-h-[480px] w-auto"
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
