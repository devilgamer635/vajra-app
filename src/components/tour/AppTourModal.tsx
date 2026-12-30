"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, ExternalLink, Sparkles, X } from "lucide-react";

export interface TourStop {
  title: string;
  route: string;
  badge: string;
  summary: string;
  tip: string;
}

export const TOUR_STOPS: TourStop[] = [
  {
    title: "Command Home & Progress",
    route: "/home",
    badge: "Overview",
    summary: "Track daily streak, Diamonds, syllabus mastery, study hours, and followed teachers.",
    tip: "Check your daily progress and priority chapters before starting practice.",
  },
  {
    title: "JEE Main PYQ Arena",
    route: "/pyq",
    badge: "Past Papers",
    summary: "Filter JEE Main PYQs by Year, Shift, Subject, Chapter, Topic, Difficulty, and Type with KaTeX.",
    tip: "Every solved question syncs accuracy into Plan & Conquer.",
  },
  {
    title: "Independent Mock Engine",
    route: "/mock",
    badge: "CBT Simulator",
    summary: "Launch exam-specific mock tests with authentic marking schemes, timers, and analytics.",
    tip: "Review percentile trends after each completed test.",
  },
  {
    title: "Plan & Conquer Suite",
    route: "/study-corner/plan-and-conquer",
    badge: "Productivity",
    summary: "Use Global Syllabus Tracker, Deep Study Schedule, 24-Hour Routine Builder, and Focus Studio.",
    tip: "Use Smart Backlog Rescheduler when missed tasks pile up.",
  },
  {
    title: "Strike AI Mentor",
    route: "/strike-ai",
    badge: "Self-Improving RAG",
    summary: "Solve Physics, Chemistry, and Maths doubts with multi-provider inference and Strike Memory recall.",
    tip: "Rate helpful answers so Strike Memory verifies top solutions.",
  },
  {
    title: "Settings & Profile Control",
    route: "/settings",
    badge: "Control Center",
    summary: "Manage profile details, followed teachers, full telemetry, and account settings.",
    tip: "Keep your profile info updated for personalized exam support.",
  },
];

const OPEN_EVENT = "virtus-open-tour";

export function triggerAppTour() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_EVENT));
  }
}

export function AppTourModal({ autoPrompt = true }: { autoPrompt?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState("Student");
  const [hasCompletedTour, setHasCompletedTour] = useState<boolean>(true);
  const [greetingBanner, setGreetingBanner] = useState<string | null>(null);

  // Auto-dismiss ONLY the "Welcome back" greeting banner after 3 seconds
  useEffect(() => {
    if (!greetingBanner) return;
    const t = setTimeout(() => setGreetingBanner(null), 3000);
    return () => clearTimeout(t);
  }, [greetingBanner]);

  useEffect(() => {
    let active = true;
    fetch("/api/profile/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.profile) return;
        const p = data.profile;
        const displayName =
          String(p.full_name || p.username || "").trim().split(/\s+/)[0] || "Student";
        const completed = Boolean(p.has_completed_tour);

        setUserName(displayName);
        setHasCompletedTour(completed);

        const sessionGreetKey = `virtus_greeted_${p.id || displayName}`;
        if (!sessionStorage.getItem(sessionGreetKey)) {
          sessionStorage.setItem(sessionGreetKey, "1");
          setGreetingBanner(
            completed ? `Welcome back, ${displayName}!` : `Welcome, ${displayName}!`
          );
        }

        if (autoPrompt && !completed) {
          setStep(0);
          setOpen(true);
        }
      })
      .catch(() => {});

    const onManualOpen = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onManualOpen);
    return () => {
      active = false;
      window.removeEventListener(OPEN_EVENT, onManualOpen);
    };
  }, [autoPrompt]);

  const markTourCompleted = async () => {
    setHasCompletedTour(true);
    setOpen(false);
    try {
      await fetch("/api/tour/complete", { method: "POST" });
    } catch {
      // non-fatal
    }
  };

  const currentStop = TOUR_STOPS[step] ?? TOUR_STOPS[0];
  const isLast = step === TOUR_STOPS.length - 1;

  return (
    <>
      {greetingBanner && (
        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/30 bg-[#0b1324]/95 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 shadow-lg backdrop-blur-xl">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400 shrink-0" />
              {greetingBanner}
            </span>
            <button
              type="button"
              onClick={() => setGreetingBanner(null)}
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 hover:underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0b1324] p-6 shadow-2xl space-y-5 text-slate-100">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300 shadow-sm">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    {hasCompletedTour ? "Virtus Tour" : `Welcome, ${userName}!`} ? Step {step + 1}/{TOUR_STOPS.length}
                  </p>
                  <h2 className="text-lg font-bold text-white">{currentStop.title}</h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void markTourCompleted()}
                aria-label="Skip and close tour"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex gap-1">
              {TOUR_STOPS.map((s, idx) => (
                <div
                  key={s.route + idx}
                  className={
                    idx <= step
                      ? "h-1.5 flex-1 rounded-full bg-cyan-400"
                      : "h-1.5 flex-1 rounded-full bg-slate-800"
                  }
                />
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#070b14] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-cyan-300">
                  {currentStop.badge}
                </span>
                {pathname !== currentStop.route && (
                  <button
                    type="button"
                    onClick={() => {
                      router.push(currentStop.route);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:underline"
                  >
                    Open {currentStop.route} <ExternalLink className="h-3 w-3" />
                  </button>
                )}
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{currentStop.summary}</p>
              <p className="text-xs font-medium text-slate-400">
                <strong className="text-cyan-300">Pro tip:</strong> {currentStop.tip}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>

              <div className="flex items-center gap-2">
                {!isLast && (
                  <button
                    type="button"
                    onClick={() => void markTourCompleted()}
                    className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Skip Tour
                  </button>
                )}
                {isLast ? (
                  <button
                    type="button"
                    onClick={() => void markTourCompleted()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-cyan-400"
                  >
                    Finish &amp; Start Studying
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(TOUR_STOPS.length - 1, s + 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-cyan-400"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
