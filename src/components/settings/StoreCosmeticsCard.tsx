"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Crown,
  Gem,
  Loader2,
  Palette,
  Share2,
  Shield,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  DEFAULT_STORE_STATE,
  STORE_ITEMS,
  type StoreItem,
  type UserStoreState,
} from "@/config/store.config";
import { playVajraChime } from "@/lib/vajra/soundEngine";

export function StoreCosmeticsCard() {
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);
  const [storeState, setStoreState] = useState<UserStoreState>(DEFAULT_STORE_STATE);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadStore = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (!res.ok) return;
      const d = await res.json();
      setBalance(Number(d.balance ?? 0));
      if (d.storeState) {
        setStoreState(d.storeState);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStore();
  }, [loadStore]);

  const equipItem = async (item: StoreItem) => {
    setBusyId(item.id);
    setNotice(null);
    try {
      const res = await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "equip", itemId: item.id }),
      });
      const d = await res.json();
      if (!res.ok) {
        setNotice(d.error || "Could not equip item.");
        return;
      }
      if (d.storeState) {
        setStoreState(d.storeState);
        if (item.category === "accent" && d.storeState.equippedAccent) {
          localStorage.setItem("vajra_accent_theme", d.storeState.equippedAccent);
          window.dispatchEvent(
            new CustomEvent("VIRTUS:accent-change", {
              detail: { accent: d.storeState.equippedAccent },
            })
          );
        }
      }
      playVajraChime("click");
      setNotice(`Equipped ${item.name}!`);
    } finally {
      setBusyId(null);
    }
  };

  const ownedFrames = STORE_ITEMS.filter(
    (i) => i.category === "frame" && storeState.owned.includes(i.id)
  );
  const ownedTitles = STORE_ITEMS.filter(
    (i) => i.category === "title" && storeState.owned.includes(i.id)
  );
  const ownedAccents = STORE_ITEMS.filter(
    (i) => i.category === "accent" && storeState.owned.includes(i.id)
  );

  return (
    <section className="rounded-2xl border border-cyan-500/25 bg-[#0b1324]/95 p-5 sm:p-6 shadow-lg space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <h2 className="font-display text-base sm:text-lg font-bold text-white">
            Gem Store Cosmetics &amp; Streak Freezes
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-200">
            <Shield className="h-3.5 w-3.5 text-sky-400" /> {storeState.streakFreezes}/5 Freezes
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-cyan-200">
            <Gem className="h-3.5 w-3.5 text-cyan-400" /> {balance.toLocaleString("en-IN")}
          </span>
          <Link
            href="/store"
            className="rounded-lg bg-cyan-500 px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition"
          >
            Open Store
          </Link>
          <Link
            href="/share-card"
            className="inline-flex items-center gap-1 rounded-lg border border-fuchsia-400/35 bg-fuchsia-500/15 px-2.5 py-1 text-[11px] font-bold text-fuchsia-200 hover:bg-fuchsia-500/25 transition"
          >
            <Share2 className="h-3 w-3" /> Share Card
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-4 text-xs text-sky-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Syncing unlocked cosmetics...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Owned Frames */}
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5 text-amber-400" /> Profile Frames
            </div>
            <div className="space-y-1.5">
              {ownedFrames.map((item) => {
                const active = storeState.equippedFrame === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={active || busyId === item.id}
                    onClick={() => void equipItem(item)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                      active
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 font-bold"
                        : "border-slate-800 bg-[#0b1122] text-slate-300 hover:border-sky-400/50"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className={`inline-block h-4 w-4 rounded-full bg-slate-800 ${item.ringClass || ""}`} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Owned Titles */}
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-cyan-400" /> Rank Titles
            </div>
            <div className="space-y-1.5">
              {ownedTitles.map((item) => {
                const active = storeState.equippedTitle === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={active || busyId === item.id}
                    onClick={() => void equipItem(item)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                      active
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 font-bold"
                        : "border-slate-800 bg-[#0b1122] text-slate-300 hover:border-sky-400/50"
                    }`}
                  >
                    <span className="truncate">{item.name}</span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Owned Accents */}
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5 text-fuchsia-400" /> App Accent Themes
            </div>
            <div className="space-y-1.5">
              {ownedAccents.map((item) => {
                const active = storeState.equippedAccent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={active || busyId === item.id}
                    onClick={() => void equipItem(item)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                      active
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 font-bold"
                        : "border-slate-800 bg-[#0b1122] text-slate-300 hover:border-sky-400/50"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="inline-block h-3.5 w-3.5 rounded-md border border-white/20 shrink-0"
                        style={{ backgroundColor: item.swatchHex || "#22d3ee" }}
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {notice && (
        <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
          {notice}
        </div>
      )}
    </section>
  );
}
