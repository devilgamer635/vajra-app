"use client";
import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Compass, ArrowRight, ArrowLeft, X, ExternalLink, Sparkles } from "lucide-react";

export interface TourStop {
  title: string;
  route: string;
  badge: string;
  summary: string;
  tip: string;
}

export const TOUR_STOPS: TourStop[] = [
  { title: "Command Home", route: "/home", badge: "Overview", summary: "Track daily streak, Diamonds, accuracy, and jump straight into your active study flow.", tip: "Check your daily goal bar at the top before starting practice." },
  { title: "PYQ Arena", route: "/pyq", badge: "Past Papers", summary: "Browse chapter weightage, year windows, and practice exam PYQs with timers, hints, and KaTeX.", tip: "Filter by chapter and difficulty to target weak spots." },
  { title: "Independent Mock Engine", route: "/mock", badge: "CBT Simulator", summary: "Launch exam-specific mock tests with authentic marking schemes, timers, and post-test analytics.", tip: "Configure duration and subject mix to match your target exam." },
  { title: "Study Corner & Predictors", route: "/study-corner", badge: "Revision & Rank", summary: "Use flashcards, short notes, focus timers, and multi-model rank/percentile/college predictors.", tip: "Save predictor scenarios to compare shifts and categories." },
  { title: "NETWORK Community", route: "/practice", badge: "Peer Doubts", summary: "Post tough LaTeX questions, share hints or solutions, upvote helpful replies, and mark accepted answers.", tip: "Use Preview before posting equations so LaTeX renders cleanly." },
  { title: "Settings, Referrals & Theme", route: "/settings", badge: "Control Center", summary: "Switch Dark / Light / System theme, manage profile & exams, share or redeem referral codes, and view stats.", tip: "Copy your VIRTUS ID to connect with study buddies." },
];

const SEEN_KEY = "virtus_tour_seen_v1";
const OPEN_EVENT = "virtus-open-tour";

export function triggerAppTour() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_EVENT));
}

export function AppTourModal({ autoPrompt = true }: { autoPrompt?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!autoPrompt) return;
    try {
      if (!localStorage.getItem(SEEN_KEY)) setOpen(true);
    } catch {}
  }, [autoPrompt]);

  useEffect(() => {
    const onOpen = () => { setIdx(0); setOpen(true); };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const closeTour = () => {
    setOpen(false);
    try { localStorage.setItem(SEEN_KEY, "1"); } catch {}
  };

  if (!open) return null;
  const stop = TOUR_STOPS[idx] ?? TOUR_STOPS[0];
  const isLast = idx === TOUR_STOPS.length - 1;

  const goToStop = () => {
    if (pathname !== stop.route) router.push(stop.route);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-3 sm:p-5">
      <div className="w-full max-w-lg rounded-2xl border border-cyan-400/35 bg-zinc-950 p-5 shadow-2xl space-y-4 animate-gem-pop">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              VIRTUS Guided Tour ({idx + 1}/{TOUR_STOPS.length})
            </span>
          </div>
          <button type="button" onClick={closeTour} aria-label="Close tour" className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-1">
          {TOUR_STOPS.map((s, i) => (
            <button
              key={s.route}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Step ${i + 1}: ${s.title}`}
              className={`h-1.5 flex-1 rounded-full transition ${i === idx ? "bg-cyan-400" : i < idx ? "bg-white/40" : "bg-white/10"}`}
            />
          ))}
        </div>

        <div className="space-y-2 rounded-xl border border-white/10 bg-black p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-white">{stop.title}</h3>
            <span className="rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">{stop.badge}</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{stop.summary}</p>
          <p className="text-[11px] text-cyan-300/90 flex items-center gap-1.5 pt-1">
            <Sparkles className="h-3.5 w-3.5 shrink-0" /> {stop.tip}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <button type="button" onClick={closeTour} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
              Skip / Cancel
            </button>
            <button type="button" onClick={goToStop} className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition">
              <ExternalLink className="h-3.5 w-3.5" /> Visit {stop.route}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} className="inline-flex items-center gap-1 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-200 disabled:opacity-35 hover:bg-white/10 transition">
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            <button type="button" onClick={() => (isLast ? closeTour() : setIdx((i) => i + 1))} className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-cyan-300 transition">
              {isLast ? "Finish" : "Next"} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}