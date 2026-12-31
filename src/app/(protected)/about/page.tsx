"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  BookOpenCheck,
  Bot,
  Calculator,
  Compass,
  Cpu,
  Gem,
  Globe,
  Layers,
  Library,
  MessageSquare,
  Network,
  Settings,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
} from "lucide-react";
import { triggerAppTour, TOUR_STOPS } from "@/components/tour/AppTourModal";

const PILLARS = [
  {
    icon: Cpu,
    title: "Strict Exam-Calibrated Engineering",
    desc: "Every mock test, chapter filter, timer, and marking rule is built to mirror real NTA, IIT, BITSAT, and state CET computer-based testing?with zero chapter bleeding, zero duplicate questions, and real wall-clock auto-submission.",
  },
  {
    icon: Calculator,
    title: "Multi-Model Statistical Accuracy",
    desc: "Instead of a single guess, our Rank & College Predictor combines 4 independent curves (Empirical Anchor, Logistic S-Curve, Gaussian Normal CDF, and Power-Tail Competition) with live Category, Home State, Female Supernumerary, and PwD counseling rules.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Distraction Dark Focus",
    desc: "Designed from the ground up in high-contrast obsidian dark mode with locked exam headers, KaTeX mathematical typesetting, and globally synced chapter progress so every hour goes directly into rank improvement.",
  },
];

const MODULES = [
  {
    icon: BookOpenCheck,
    title: "PYQ Arena",
    route: "/pyq",
    tag: "Past Papers",
    desc: "Authentic JEE Main & JEE Advanced previous year questions filterable by year, shift, subject, chapter, difficulty, and question type with KaTeX math, hints, bookmarks, and instant solutions.",
  },
  {
    icon: Swords,
    title: "Strict Mock Arena & CBT",
    route: "/mock",
    tag: "CBT Simulator",
    desc: "Generate chapter-isolated or full-syllabus mocks across 17 engineering exams. Features real wall-clock countdowns, auto-submit on expiry, Leave & Save progress sync, and deep post-test analytics.",
  },
  {
    icon: Calculator,
    title: "Multi-Model Predictors",
    route: "/study-corner/predictors",
    tag: "Rank & Colleges",
    desc: "Estimate exact percentiles, CRL & Category ranks, and Safe / Target / Reach institutes across 17 exams with dynamic shift difficulty, 2024-2026 baselines, and saved scenario comparisons.",
  },
  {
    icon: Library,
    title: "Study Corner",
    route: "/study-corner",
    tag: "Revision Suite",
    desc: "Unified revision workspace housing Flashcards Vault, KaTeX Short Notes Notebook, Visual Mind Maps, Mistake Log, and the complete Class 11 & 12 NCERT Go-Through PDF library.",
  },
  {
    icon: Network,
    title: "Visual Mind Maps",
    route: "/study-corner/mind-maps",
    tag: "87 Flowcharts",
    desc: "Interactive chapter flowcharts for Physics, Chemistry, and Mathematics with central concept hubs, curved branch arrows, KaTeX formulas, and custom concept illustrations.",
  },
  {
    icon: Target,
    title: "Plan & Conquer",
    route: "/study-corner/plan-and-conquer",
    tag: "Productivity",
    desc: "Global Syllabus Tracker, Deep Study Schedule with backlog rescheduler, 24-Hour Routine Builder, and Focus Studio with ambient dark themes and study-time Diamond rewards.",
  },
  {
    icon: Globe,
    title: "World Directory",
    route: "/study-corner/world",
    tag: "Ecosystem",
    desc: "Curated guides to top reference books, verified faculty & coaching ecosystems, and mentorship resources tailored for JEE and engineering entrance aspirants.",
  },
  {
    icon: BellRing,
    title: "Live Exam Alerts",
    route: "/study-corner/updates",
    tag: "Real-Time Feed",
    desc: "Live bulletin scanner tracking JEE Main City Intimation Slips, Admit Cards, BITSAT applications, JEE Advanced schedules, and state CET notifications with unread alert badges.",
  },
  {
    icon: MessageSquare,
    title: "Connect & Community",
    route: "/connect",
    tag: "Peer Network",
    desc: "Direct peer messaging, study groups with unique VIRTUS IDs, and the Community Q&A feed for posting tough doubts with LaTeX previews.",
  },
  {
    icon: Bot,
    title: "Strike AI Mentor",
    route: "/strike-ai",
    tag: "AI Tutor",
    desc: "Step-by-step Physics, Chemistry, and Mathematics doubt resolution, alternative solution methods, and exam strategy support.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8 pb-16">
      {/* Hero Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard</Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              About VIRTUS
            </h1>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              Engineering Prep OS
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            VIRTUS is a unified, distraction-free preparation operating system built for Indian engineering entrance aspirants?combining authentic PYQs, a strict CBT mock engine, 4-model rank predictors, visual mind maps, and live exam alerts under one fast roof.
          </p>
        </div>

        <button
          type="button"
          onClick={triggerAppTour}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 transition"
        >
          <Compass className="h-4 w-4" /> Take Guided Tour
        </button>
      </div>

      {/* Platform Scale Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { value: "17", label: "Entrance Exams Modeled", accent: "text-cyan-300" },
          { value: "87", label: "PCM Chapters & Mind Maps", accent: "text-emerald-300" },
          { value: "4-Model", label: "Calibrated Rank Ensemble", accent: "text-indigo-300" },
          { value: "100%", label: "Synced Progress & CBT", accent: "text-amber-300" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 text-center"
          >
            <p className={`font-mono text-xl sm:text-2xl font-extrabold ${stat.accent}`}>
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] font-medium text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Core Engineering Pillars */}
      <section className="space-y-3">
        <h2 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Layers className="h-5 w-5 text-cyan-400" /> Built Different: Core Architecture
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-slate-800/90 bg-[#0b1324] p-5 space-y-2.5"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">{p.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guided Tour Quick Strip */}
      <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#0b1529] via-[#0b1324] to-[#0a1326] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Walkthrough ({TOUR_STOPS.length} Stops)
          </p>
          <p className="text-xs sm:text-sm text-slate-300">
            Jump step-by-step across every workspace or click directly into any route below.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TOUR_STOPS.map((s) => (
            <Link
              key={s.route}
              href={s.route}
              className="rounded-lg border border-white/10 bg-[#070b14] px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition"
            >
              {s.route}
            </Link>
          ))}
        </div>
      </div>

      {/* Complete Module Directory */}
      <section className="space-y-3">
        <h2 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Gem className="h-5 w-5 text-cyan-400" /> Every Workspace Inside VIRTUS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.route}
                className="rounded-2xl border border-slate-800/90 bg-[#0b1324] p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/40 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-md border border-white/10 bg-[#070b14] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{m.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">{m.desc}</p>
                </div>
                <Link
                  href={m.route}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition w-fit"
                >
                  Open {m.title} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer Note */}
      <div className="rounded-2xl border border-white/10 bg-[#070b14] p-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <p>
          Made in India <span className="text-pink-400">&hearts;</span> for ambitious JEE, BITSAT, and Engineering Entrance students.
        </p>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200"
        >
          <Settings className="h-3.5 w-3.5" /> Open Settings &amp; Control Center
        </Link>
      </div>
    </div>
  );
}
