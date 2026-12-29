"use client";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, BookOpenCheck, Swords, Library, Share2, Bot, GraduationCap, Calculator, Gem, Sparkles, ArrowRight } from "lucide-react";
import { triggerAppTour, TOUR_STOPS } from "@/components/tour/AppTourModal";

const MODULES = [
  { icon: BookOpenCheck, title: "PYQ Arena", route: "/pyq", tag: "Past Papers", desc: "Practice previous year questions with chapter weightage, year filters, per-question timers, hints, bookmarks, and KaTeX math." },
  { icon: Swords, title: "Independent Mock Engine", route: "/mock", tag: "CBT Tests", desc: "Take exam-calibrated mocks with custom marking schemes, timers, question palettes, and post-test accuracy/time breakdowns." },
  { icon: Library, title: "Study Corner", route: "/study-corner", tag: "Revision Hub", desc: "Access flashcards, concise notes, study guides, focus timers, and reference tools tailored for competitive exam prep." },
  { icon: Calculator, title: "Multi-Model Predictors", route: "/study-corner/predictors", tag: "Rank & Colleges", desc: "Estimate percentiles, ranks, and Safe/Target/Reach college options across multiple curves, shifts, categories, and saved scenarios." },
  { icon: Share2, title: "NETWORK Community", route: "/practice", tag: "Peer Feed", desc: "Post tough problems with LaTeX live preview, share solutions or hints, upvote helpful replies, and mark accepted answers." },
  { icon: Bot, title: "Strike AI Mentor", route: "/strike-ai", tag: "Concept Help", desc: "Break down tricky derivations, alternative methods, and exam strategies step-by-step." },
  { icon: Gem, title: "Diamonds, Streaks & Referrals", route: "/settings#stats", tag: "Rewards", desc: "Earn Diamonds through consistency and referrals, climb rank tiers, and track live progress across sessions." },
  { icon: GraduationCap, title: "Settings & Royal Theme", route: "/settings", tag: "Personalization", desc: "Customize Dark, Light, or System themes, update exams/coaching/avatar, manage friends, and control account data." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <Link href="/home" className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-cyan-400 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">About VIRTUS</h1>
            <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">Royal Prep Suite</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
            Every corner of VIRTUS is built to keep your practice structured, fast, and focused—from PYQs and mocks to rank predictors, peer doubts, and live progress.
          </p>
        </div>
        <button type="button" onClick={triggerAppTour} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-black hover:bg-cyan-300 transition">
          <Compass className="h-4 w-4" /> Take Guided Tour
        </button>
      </div>

      <div className="rounded-2xl border border-cyan-400/30 bg-zinc-950 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> Stepwise Walkthrough ({TOUR_STOPS.length} Stops)
          </p>
          <p className="text-xs sm:text-sm text-zinc-300">
            Jump step-by-step across every screen, cancel anytime, or click straight into any route to explore.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TOUR_STOPS.map((s) => (
            <Link key={s.route} href={s.route} className="rounded-lg border border-white/10 bg-black px-2.5 py-1 text-[11px] font-mono text-zinc-300 hover:border-cyan-400/50 hover:text-cyan-200 transition">
              {s.route}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.route} className="vajra-glass rounded-2xl p-5 flex flex-col justify-between gap-4 transition">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-md border border-white/10 bg-black px-2 py-0.5 font-mono text-[10px] text-zinc-400">{m.tag}</span>
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold text-white">{m.title}</h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{m.desc}</p>
              </div>
              <Link href={m.route} className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition w-fit">
                Open {m.route} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}