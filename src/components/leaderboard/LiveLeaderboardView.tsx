/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Crown,
  Flame,
  Gem,
  Loader2,
  Medal,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import type { LeaderboardEntry } from "@/app/api/leaderboard/route";
import { getStoreItem } from "@/config/store.config";

type SortTab = "points" | "gems" | "accuracy" | "streak" | "solved";
type ClassFilter = "all" | "11th" | "12th" | "Dropper";

function TierBadge({ tier }: { tier: string }) {
  const styles: Record<string, string> = {
    "Vajra Elite": "border-amber-400/50 bg-amber-500/20 text-amber-200",
    Diamond: "border-cyan-400/50 bg-cyan-500/20 text-cyan-200",
    Platinum: "border-indigo-400/45 bg-indigo-500/20 text-indigo-200",
    Gold: "border-yellow-400/40 bg-yellow-500/15 text-yellow-200",
    Silver: "border-slate-400/35 bg-slate-500/15 text-slate-200",
    Bronze: "border-orange-400/35 bg-orange-500/15 text-orange-200",
  };
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
        styles[tier] || styles.Bronze
      }`}
    >
      {tier}
    </span>
  );
}

function AvatarBadge({ entry }: { entry: LeaderboardEntry }) {
  const initials = entry.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
  if (entry.avatar) {
    return (
      <img
        src={entry.avatar}
        alt={entry.name}
        className={`h-9 w-9 rounded-full object-cover shrink-0 ${getStoreItem(entry.equippedFrame || "frame_default")?.ringClass || "ring-1 ring-sky-400/35"}`}
      />
    );
  }
  return (
    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-xs font-extrabold text-sky-200 ${getStoreItem(entry.equippedFrame || "frame_default")?.ringClass || "ring-1 ring-sky-400/35"}`}>
      {initials || "VJ"}
    </div>
  );
}

export function LiveLeaderboardView({ backHref = "/home", backLabel = "Back to Dashboard" }: { backHref?: string; backLabel?: string }) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [me, setMe] = useState<LeaderboardEntry | null>(null);
  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sortTab, setSortTab] = useState<SortTab>("points");
  const [classFilter, setClassFilter] = useState<ClassFilter>("all");
  const [query, setQuery] = useState("");

  const loadBoard = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await fetch("/api/leaderboard", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setEntries(Array.isArray(data.entries) ? data.entries : []);
      setMe(data.me || null);
      setTotalStudents(Number(data.totalStudents || 0));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadBoard(false);
  }, [loadBoard]);

  const sortedFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = entries.filter((e) => {
      if (classFilter !== "all" && e.studentClass !== classFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.username.toLowerCase().includes(q) ||
        e.vajraId.toLowerCase().includes(q) ||
        e.coaching.toLowerCase().includes(q)
      );
    });

    const sorted = [...list].sort((a, b) => {
      if (sortTab === "gems") return b.gems - a.gems || b.points - a.points;
      if (sortTab === "accuracy") {
        const aQual = a.totalAttempted >= 5 ? 1 : 0;
        const bQual = b.totalAttempted >= 5 ? 1 : 0;
        if (bQual !== aQual) return bQual - aQual;
        return b.accuracyPct - a.accuracyPct || b.totalCorrect - a.totalCorrect;
      }
      if (sortTab === "streak") return b.streakDays - a.streakDays || b.longestStreak - a.longestStreak;
      if (sortTab === "solved") return b.totalCorrect - a.totalCorrect || b.totalAttempted - a.totalAttempted;
      return b.points - a.points;
    });

    return sorted.map((item, idx) => ({ ...item, displayRank: idx + 1 }));
  }, [entries, sortTab, classFilter, query]);

  const topThree = sortedFiltered.slice(0, 3);
  const myViewRank = sortedFiltered.find((e) => e.isMe)?.displayRank ?? me?.rank ?? null;
  const rivalAbove =
    myViewRank && myViewRank > 1 ? sortedFiltered[myViewRank - 2] : null;

  const metricLabel = (e: LeaderboardEntry) => {
    if (sortTab === "gems") return `${e.gems.toLocaleString("en-IN")} Gems`;
    if (sortTab === "accuracy") return e.totalAttempted > 0 ? `${e.accuracyPct}% Acc` : "No attempts";
    if (sortTab === "streak") return `${e.streakDays}d Streak`;
    if (sortTab === "solved") return `${e.totalCorrect} Solved`;
    return `${e.points.toLocaleString("en-IN")} pts`;
  };

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300 transition"
        >
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-[11px] font-bold text-amber-300">
            <Crown className="h-3.5 w-3.5" /> {totalStudents} Live Scholars
          </span>
          <button
            type="button"
            onClick={() => void loadBoard(true)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0b1122] px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:border-sky-400/40 hover:text-white"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} /> Sync
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Trophy className="h-6 w-6 sm:h-7 sm:w-7 text-amber-400" /> VAJRA Global Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Live rankings synced straight from Supabase across Gems, verified PYQ accuracy, daily streaks, and mastered chapters.
          </p>
        </div>
        {me && (
          <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 text-right">
            <div className="text-[10px] uppercase tracking-wider text-sky-300 font-bold">Your Global Rank</div>
            <div className="font-mono text-2xl font-extrabold text-white">
              #{myViewRank ?? me.rank}
              <span className="ml-1.5 text-xs font-normal text-slate-400">/ {totalStudents}</span>
            </div>
            {rivalAbove && sortTab === "points" && (
              <div className="text-[11px] text-amber-300 mt-0.5">
                +{Math.max(1, rivalAbove.points - me.points)} pts to pass {rivalAbove.name.split(" ")[0]}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Podium Cards (Top 3) */}
      {!loading && topThree.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {topThree.map((entry, idx) => {
            const podiumAccent =
              idx === 0
                ? "border-amber-400/55 bg-gradient-to-b from-amber-500/15 to-[#0b1122]"
                : idx === 1
                ? "border-slate-400/45 bg-gradient-to-b from-slate-400/10 to-[#0b1122]"
                : "border-orange-400/40 bg-gradient-to-b from-orange-500/10 to-[#0b1122]";
            const medalColor =
              idx === 0 ? "text-amber-300" : idx === 1 ? "text-slate-200" : "text-orange-300";
            return (
              <div
                key={entry.userId}
                className={`rounded-2xl border p-4 space-y-3 vajra-card-lift ${podiumAccent}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1 font-mono text-sm font-extrabold ${medalColor}`}>
                    <Medal className="h-4 w-4" /> #{entry.displayRank}
                  </span>
                  <TierBadge tier={entry.tier} />
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <AvatarBadge entry={entry} />
                  <div className="min-w-0">
                    <div className="truncate font-bold text-sm text-white">
                      {entry.name}
                      {entry.isMe && (
                        <span className="ml-1.5 rounded bg-sky-500 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-950">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="truncate text-[11px] text-slate-400">
                      {entry.studentClass} {"\u00b7"} {entry.coaching}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                  <span className="font-mono font-extrabold text-white">{metricLabel(entry)}</span>
                  <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                    <Flame className="h-3.5 w-3.5" /> {entry.streakDays}d
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sort Tabs + Class Filter + Search */}
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "points", label: "Overall", icon: Trophy },
              { id: "gems", label: "Gems", icon: Gem },
              { id: "accuracy", label: "Accuracy", icon: Target },
              { id: "streak", label: "Streak", icon: Flame },
              { id: "solved", label: "Solved", icon: CheckCircle2 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSortTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  sortTab === t.id
                    ? "bg-sky-500 text-slate-950"
                    : "border border-slate-800 bg-[#0b1122] text-slate-300 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value as ClassFilter)}
            className="rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-1.5 text-xs font-semibold text-slate-200 outline-none focus:border-sky-400"
          >
            <option value="all">All Classes</option>
            <option value="11th">Class 11th</option>
            <option value="12th">Class 12th</option>
            <option value="Dropper">Dropper</option>
          </select>

          <div className="relative flex-1 sm:w-48">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student or ID..."
              className="w-full rounded-xl border border-slate-800 bg-[#0b1122] pl-8 pr-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-400"
            />
          </div>
        </div>
      </div>

      {/* Full Rankings Table */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-14 text-xs text-sky-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading live VAJRA rankings...
          </div>
        ) : sortedFiltered.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">
            No students match that filter yet.
          </div>
        ) : (
          sortedFiltered.map((r) => (
            <div
              key={r.userId}
              className={`flex items-center justify-between gap-2 sm:gap-3 border-b border-slate-800/80 px-3 sm:px-4 py-3 last:border-0 text-xs sm:text-sm ${
                r.isMe ? "bg-sky-500/15" : "hover:bg-white/[0.02]"
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="w-8 font-mono text-xs sm:text-sm font-extrabold text-sky-300 shrink-0">
                  #{r.displayRank}
                </span>
                <AvatarBadge entry={r} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-bold text-white truncate">
                    <span className="truncate">{r.name}</span>
                    {r.isMe && (
                      <span className="shrink-0 rounded bg-sky-500 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-950">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-400">
                    <span className="font-mono">{r.vajraId}</span>
                    <span>{"\u00b7"}</span>
                    <span>{r.studentClass}</span>
                    <TierBadge tier={r.tier} />
                    {(() => { const ti = getStoreItem(r.equippedTitle || ""); return ti?.badgeText ? <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${ti.titleClass || ""}`}>{ti.badgeText}</span> : null; })()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-5 shrink-0 text-right">
                <div className="hidden md:block text-xs text-cyan-300 font-mono font-semibold">
                  {r.gems} Gems
                </div>
                <div className="hidden sm:block text-xs text-emerald-300 font-semibold">
                  {r.totalAttempted > 0 ? `${r.accuracyPct}%` : "--"}
                </div>
                <div className="hidden sm:inline-flex items-center gap-1 text-xs text-amber-300 font-semibold">
                  <Flame className="h-3.5 w-3.5" /> {r.streakDays}d
                </div>
                <div className="font-mono text-xs sm:text-sm font-extrabold text-white min-w-[72px]">
                  {metricLabel(r)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Scoring Formula Note */}
      <div className="rounded-xl border border-slate-800 bg-[#0b1122]/70 p-3.5 text-xs text-slate-400 flex items-center gap-2">
        <Shield className="h-4 w-4 text-sky-400 shrink-0" />
        <span>
          Score combines verified solved PYQs (+12), accuracy bonus, daily streak (+30/d), mastered chapters (+45), mock tests (+40), and lifetime Gems (+2). <Sparkles className="inline h-3.5 w-3.5 text-amber-300" />
        </span>
      </div>
    </div>
  );
}
