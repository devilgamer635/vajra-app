// ===== [SECTION: LAYOUT / TopBar] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Lock, Menu, MessageCircle, Search, X } from "lucide-react";
import { playVajraChime } from "@/lib/vajra/soundEngine";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
import type { GemCreditEventDetail } from "./GemBurstOverlay";

interface TopBarProps {
  initialGems: number;
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
  isExamLocked?: boolean;
}

const SEEN_ALERTS_KEY = "virtus_seen_exam_alerts_v1";

export function TopBar({
  initialGems,
  onOpenDrawer,
  onOpenSearch,
  isExamLocked = false,
}: TopBarProps) {
  const pathname = usePathname();
  const [displayGems, setDisplayGems] = useState(initialGems);
  const [unreadAlerts, setUnreadAlerts] = useState(0);
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [chatToast, setChatToast] = useState<{ id: string; senderName: string; preview: string } | null>(null);

  useEffect(() => {
    setDisplayGems(initialGems);
  }, [initialGems]);

  useEffect(() => {
    let active = true;
    fetch("/api/profile/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const live = d?.profile?.vajra_gems_balance;
        if (active && typeof live === "number") setDisplayGems(live);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const syncAlerts = async () => {
      try {
        const res = await fetch("/api/exam-updates");
        if (!res.ok) return;
        const data = (await res.json()) as { alertIds?: string[] };
        const ids = Array.isArray(data.alertIds) ? data.alertIds : [];
        const rawSeen = localStorage.getItem(SEEN_ALERTS_KEY);
        const seenSet = new Set<string>(rawSeen ? JSON.parse(rawSeen) : []);
        const count = ids.filter((id) => !seenSet.has(id)).length;
        if (active) setUnreadAlerts(count);
      } catch {}
    };
    void syncAlerts();
    const onRead = () => setUnreadAlerts(0);
    window.addEventListener("VIRTUS:alerts-read", onRead);
    return () => {
      active = false;
      window.removeEventListener("VIRTUS:alerts-read", onRead);
    };
  }, [pathname]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<GemCreditEventDetail>).detail;
      const target = detail.newBalance;

      setDisplayGems((prev) => {
        const diff = target - prev;
        if (diff <= 0) return target;
        const steps = 12;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setDisplayGems(Math.round(prev + (diff * step) / steps));
          if (step >= steps) clearInterval(interval);
        }, 25);
        return prev;
      });
    };

    const balanceHandler = (e: Event) => {
      const nb = (e as CustomEvent<{ newBalance?: number }>).detail?.newBalance;
      if (typeof nb === "number") setDisplayGems(nb);
    };
    window.addEventListener("VIRTUS:gem-credit", handler);
    window.addEventListener("VIRTUS:gem-balance", balanceHandler);
    return () => {
      window.removeEventListener("VIRTUS:gem-credit", handler);
      window.removeEventListener("VIRTUS:gem-balance", balanceHandler);
    };
  }, []);

  useEffect(() => {
    if (isExamLocked) return;
    if (pathname === "/connect") {
      setUnreadChatCount(0);
      setChatToast(null);
      try {
        const lastKnown = localStorage.getItem("vajra_last_chat_ping_id");
        if (lastKnown) localStorage.setItem("vajra_seen_chat_msg_id", lastKnown);
      } catch {}
      return;
    }

    let active = true;
    const pollChatPing = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/social?ping=1", { cache: "no-store" });
        if (!res.ok || !active) return;
        const d = (await res.json()) as {
          pendingRequests?: number;
          latestMessage?: { id: string; senderName: string; preview: string } | null;
        };
        const pending = Number(d.pendingRequests || 0);
        const latest = d.latestMessage;
        let hasNewMsg = false;
        if (latest?.id) {
          const seenId = localStorage.getItem("vajra_seen_chat_msg_id") || "";
          const prevPingId = localStorage.getItem("vajra_last_chat_ping_id") || "";
          localStorage.setItem("vajra_last_chat_ping_id", latest.id);
          if (seenId && seenId !== latest.id) {
            hasNewMsg = true;
            if (prevPingId && prevPingId !== latest.id) {
              playVajraChime("message");
              setChatToast({
                id: latest.id,
                senderName: latest.senderName,
                preview: latest.preview,
              });
              setTimeout(() => {
                setChatToast((cur) => (cur?.id === latest.id ? null : cur));
              }, 6000);
            }
          } else if (!seenId) {
            localStorage.setItem("vajra_seen_chat_msg_id", latest.id);
          }
        }
        if (active) setUnreadChatCount(pending + (hasNewMsg ? 1 : 0));
      } catch {}
    };

    void pollChatPing();
    const t = setInterval(pollChatPing, 20000);
    return () => {
      active = false;
      clearInterval(t);
    };
  }, [pathname, isExamLocked]);

  return (
    <>
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#070b14]/95 shadow-md backdrop-blur-md safe-top">
      <div className="mx-auto grid h-14 max-w-7xl grid-cols-3 items-center px-3 sm:px-6">
        {/* Top-Left: Sidebar + Search */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={isExamLocked ? undefined : onOpenDrawer}
            disabled={isExamLocked}
            aria-label={isExamLocked ? "Navigation locked during exam" : "Open navigation menu"}
            title={isExamLocked ? "Use Leave & Save inside the test to exit" : "Open menu"}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              isExamLocked
                ? "cursor-not-allowed border-white/5 bg-white/[0.02] text-zinc-600"
                : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white active:scale-95"
            }`}
          >
            {isExamLocked ? <Lock className="h-3.5 w-3.5" /> : <Menu className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={isExamLocked ? undefined : onOpenSearch}
            disabled={isExamLocked}
            aria-label={isExamLocked ? "Search locked during exam" : "Search"}
            className={`flex h-9 items-center gap-2 rounded-xl border px-2.5 sm:px-3 text-xs transition ${
              isExamLocked
                ? "cursor-not-allowed border-white/5 bg-white/[0.02] text-zinc-600"
                : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:bg-white/[0.08] hover:text-white active:scale-95"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{isExamLocked ? "Exam Mode" : "Search"}</span>
            {!isExamLocked && (
              <kbd className="hidden lg:inline rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                Ctrl K
              </kbd>
            )}
          </button>
        </div>

        {/* Center: Clean VAJRA Wordmark */}
        <div className="flex justify-center">
          {isExamLocked ? (
            <span
              title="Live CBT Exam Session Active"
              className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-extrabold tracking-[0.22em] text-white select-none"
            >
              VAJRA
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold tracking-normal text-emerald-300">
                LIVE CBT
              </span>
            </span>
          ) : (
            <Link
              href="/home"
              aria-label="VAJRA Home"
              className="font-display text-base sm:text-lg font-extrabold tracking-[0.26em] text-white hover:opacity-85 transition"
            >
              VAJRA
            </Link>
          )}
        </div>

        {/* Top-Right: Exam Alerts Bell + Diamonds (Locked mid-test) */}
        <div className="flex items-center justify-end gap-2">
          {!isExamLocked && (
            <>
            <Link
              href="/connect"
              aria-label="Connect Chats"
              title="VAJRA Connect Chats"
              onClick={() => {
                setUnreadChatCount(0);
                setChatToast(null);
              }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:border-sky-400/45 hover:bg-white/[0.08] hover:text-white active:scale-95 transition"
            >
              <MessageCircle className="h-4 w-4" />
              {unreadChatCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-400 px-1 font-mono text-[9px] font-extrabold text-slate-950 shadow">
                  {unreadChatCount > 9 ? "9+" : unreadChatCount}
                </span>
              )}
            </Link>
          <Link
              href="/study-corner/updates"
              aria-label="Exam Alerts"
              title={unreadAlerts > 0 ? `${unreadAlerts} new exam alerts` : "Exam Alerts"}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-300 hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white transition"
            >
              <Bell className="h-4 w-4" />
              {unreadAlerts > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[9px] font-bold text-white ring-2 ring-[#070b14]">
                  {unreadAlerts > 9 ? "9+" : unreadAlerts}
                </span>
              )}
            </Link>
          </>
          )}

          {isExamLocked ? (
            <div
              title="Diamonds (locked during active exam)"
              className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 opacity-80 select-none"
            >
              <VajraDiamondIcon className="h-4 w-4" />
              <span className="font-mono text-xs sm:text-sm font-bold text-white">
                {displayGems.toLocaleString("en-IN")}
              </span>
            </div>
          ) : (
            <Link
              href="/settings"
              title="VAJRA Diamonds"
              className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 hover:border-white/25 hover:bg-white/[0.08] transition"
            >
              <VajraDiamondIcon className="h-4 w-4" />
              <span className="font-mono text-xs sm:text-sm font-bold text-white">
                {displayGems.toLocaleString("en-IN")}
              </span>
            </Link>
          )}
        </div>
      </div>
    </header>
      {chatToast && (
        <div className="fixed bottom-4 left-4 z-[65] max-w-xs sm:max-w-sm vajra-pop-in">
          <div className="flex items-start gap-2.5 rounded-2xl border border-sky-400/45 bg-[#0b1122]/95 p-3 shadow-2xl">
            <Link
              href="/connect"
              onClick={() => {
                setChatToast(null);
                setUnreadChatCount(0);
              }}
              className="flex items-start gap-2.5 min-w-0 flex-1"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold text-white">
                  {chatToast.senderName}
                </span>
                <span className="block truncate text-[11px] text-slate-300">
                  {chatToast.preview}
                </span>
                <span className="block text-[10px] font-semibold text-sky-400 mt-0.5">
                  Tap to reply in Connect
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setChatToast(null)}
              className="rounded-lg p-1 text-slate-400 hover:text-white"
              aria-label="Dismiss chat notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
// ===== [END SECTION] =====
