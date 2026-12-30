"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarClock, CheckSquare, Sparkles, Timer } from "lucide-react";

const PLAN_ITEMS = [
  {
    title: "Syllabus Tracker",
    href: "/study-corner/syllabus",
    badge: "5-Stage Sync",
    description: "Track Theory, Practice, PYQs, Test, and Revision synced with Flashcards, Notes, and Mind Maps.",
    icon: CheckSquare,
  },
  {
    title: "Schedule",
    href: "/study-corner/schedule",
    badge: "Day / Week / Month",
    description: "Plan and track daily study blocks and revision timetables across day, week, month, and year views.",
    icon: CalendarClock,
  },
  {
    title: "24h Routine",
    href: "/study-corner/routine",
    badge: "Daily Rhythm",
    description: "Architect your recurring 24-hour study, sleep, coaching, and break blocks.",
    icon: Sparkles,
  },
  {
    title: "Focus Mode",
    href: "/study-corner/timer",
    badge: "Pomodoro & Exam",
    description: "Distraction-free focus sprints and full exam timers with automatic study-time gem rewards.",
    icon: Timer,
  },
];

export default function PlanAndConquerHubPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div>
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Plan &amp; Conquer</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Select a planning and execution tool to open its dedicated workspace.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PLAN_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1324] p-5 hover:border-cyan-400/50 hover:bg-[#101a30] transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#070b14] px-2.5 py-0.5 text-[11px] text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-4 inline-flex items-center text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition">
                Open {item.title} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
