"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Crown,
  Flame,
  Gem,
  Loader2,
  Palette,
  Shield,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  DEFAULT_STORE_STATE,
  STORE_ITEMS,
  type StoreItem,
  type StoreItemCategory,
  type UserStoreState,
} from "@/config/store.config";
import { playVajraChime } from "@/lib/vajra/soundEngine";

export default function VajraGemStorePage() {
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [storeState, setStoreState] = useState<UserStoreState>(DEFAULT_STORE_STATE);
  const [tab, setTab] = useState<StoreItemCategory | "all">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);

  const loadStore = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (!res.ok) return;
      const d = await res.json();
      setBalance(Number(d.balance ?? 0));
      setDailyStreak(Number(d.dailyStreak ?? 0));
      if (d.storeState) {
        setStoreState(d.storeState);
        if (typeof window !== "undefined" && d.storeState.equippedAccent) {
          localStorage.setItem("vajra_accent_theme", d.storeState.equippedAccent);
          window.dispatchEvent(
            new CustomEvent("VIRTUS:accent-change", { detail: { accent: d.storeState.equippedAccent } })
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStore();
  }, [loadStore]);

  const handleAction = async (item: StoreItem, action: "buy" | "equip") => {
    setBusyId(item.id);
    setToast(null);
    try {
      const res = await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, itemId: item.id }),
      });
      const d = await res.json();
      if (!res.ok) {
        playVajraChime("wrong");
        setToast({ ok: false, text: d.error || "Action failed." });
        return;
      }
      if (typeof d.balance === "number") {
        setBalance(d.balance);
        window.dispatchEvent(new CustomEvent("VIRTUS:gem-balance", { detail: { newBalance: d.balance } }));
      }
      if (d.storeState) {
        setStoreState(d.storeState);
        if (d.storeState.equippedAccent) {
          localStorage.setItem("vajra_accent_theme", d.storeState.equippedAccent);
          window.dispatchEvent(
            new CustomEvent("VIRTUS:accent-change", { detail: { accent: d.storeState.equippedAccent } })
          );
        }
      }
      playVajraChime(action === "buy" ? "gem" : "click");
      setToast({ ok: true, text: d.message || "Updated!" });
    } finally {
      setBusyId(null);
    }
  };

  const visibleItems =
    tab === "all" ? STORE_ITEMS : STORE_ITEMS.filter((i) => i.category === tab);

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/daily-5"
            className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25"
          >
            <Flame className="h-3.5 w-3.5" /> Earn +25 Gems (Daily 5)
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-extrabold text-cyan-200">
            <Gem className="h-3.5 w-3.5 text-cyan-400" /> {balance.toLocaleString("en-IN")} Gems
          </span>
        </div>
      </div>

      {/* Hero */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Sparkles className="h-6 w-6 text-cyan-400" /> VAJRA Gem Store
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Turn your hard-earned PYQ &amp; Daily 5 Gems into Streak Freezes, Leaderboard Profile Frames, Rank Titles, and Custom App Accent Themes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-center">
            <div className="text-[10px] font-bold uppercase text-sky-300">Streak Freezes</div>
            <div className="font-mono text-lg font-extrabold text-white">
              {storeState.streakFreezes}/5
            </div>
          </div>
          <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2 text-center">
            <div className="text-[10px] font-bold uppercase text-amber-300">Active Streak</div>
            <div className="font-mono text-lg font-extrabold text-white">{dailyStreak}d</div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
            toast.ok
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
              : "border-rose-400/40 bg-rose-500/15 text-rose-200"
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "All Items", icon: Sparkles },
            { id: "powerup", label: "Power-Ups", icon: Shield },
            { id: "frame", label: "Profile Frames", icon: Crown },
            { id: "title", label: "Rank Titles", icon: Tag },
            { id: "accent", label: "App Themes", icon: Palette },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                tab === t.id
                  ? "bg-sky-500 text-slate-950"
                  : "border border-slate-800 bg-[#0b1122] text-slate-300 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Store Grid */}
      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-xs text-sky-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading VAJRA Store...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleItems.map((item) => {
            const owned = storeState.owned.includes(item.id);
            const equipped =
              (item.category === "frame" && storeState.equippedFrame === item.id) ||
              (item.category === "title" && storeState.equippedTitle === item.id) ||
              (item.category === "accent" && storeState.equippedAccent === item.id);
            const isMaxPowerup =
              item.category === "powerup" && storeState.streakFreezes >= (item.maxStack ?? 5);

            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 space-y-4 vajra-card-lift ${
                  equipped
                    ? "border-cyan-400/55 bg-cyan-500/10"
                    : "border-slate-800 bg-[#0b1122]/95"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-700 bg-[#070b17] px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                      {item.category}
                    </span>
                    {equipped ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                        <Check className="h-3 w-3" /> Equipped
                      </span>
                    ) : item.price === 0 ? (
                      <span className="text-[11px] font-bold text-slate-400">FREE</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-extrabold text-cyan-300">
                        <Gem className="h-3.5 w-3.5" /> {item.price}
                      </span>
                    )}
                  </div>

                  {/* Live Visual Preview */}
                  <div className="flex items-center gap-3">
                    {item.category === "frame" && (
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-extrabold text-white ${item.ringClass || ""}`}
                      >
                        VJ
                      </div>
                    )}
                    {item.category === "accent" && (
                      <div
                        className="h-10 w-10 shrink-0 rounded-xl border border-white/20 shadow-inner"
                        style={{ background: item.swatchHex || "#22d3ee" }}
                      />
                    )}
                    {item.category === "powerup" && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 text-sky-300">
                        <Shield className="h-5 w-5" />
                      </div>
                    )}
                    {item.category === "title" && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
                        <Tag className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h2 className="font-display text-sm font-bold text-white truncate">{item.name}</h2>
                      {item.category === "title" && item.badgeText && (
                        <span
                          className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            item.titleClass || ""
                          }`}
                        >
                          {item.badgeText}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400">{item.description}</p>
                </div>

                <div>
                  {item.category === "powerup" ? (
                    <button
                      type="button"
                      disabled={busyId === item.id || isMaxPowerup || balance < item.price}
                      onClick={() => void handleAction(item, "buy")}
                      className="w-full rounded-xl bg-sky-500 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-45"
                    >
                      {busyId === item.id
                        ? "Processing..."
                        : isMaxPowerup
                        ? "Max Stack Reached (5/5)"
                        : `Buy Freeze (${item.price} Gems)`}
                    </button>
                  ) : equipped ? (
                    <button
                      type="button"
                      disabled
                      className="w-full rounded-xl border border-emerald-400/35 bg-emerald-500/15 py-2 text-xs font-bold text-emerald-300"
                    >
                      Active Now
                    </button>
                  ) : owned ? (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void handleAction(item, "equip")}
                      className="w-full rounded-xl border border-sky-400/45 bg-sky-500/15 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/25"
                    >
                      {busyId === item.id ? "Equipping..." : "Equip"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busyId === item.id || balance < item.price}
                      onClick={() => void handleAction(item, "buy")}
                      className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-45"
                    >
                      {busyId === item.id
                        ? "Unlocking..."
                        : balance < item.price
                        ? `Need ${item.price - balance} More Gems`
                        : `Unlock (${item.price} Gems)`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
