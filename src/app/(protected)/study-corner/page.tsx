"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Timer,
  GraduationCap,
  BookMarked,
  StickyNote,
  Compass,
  Share2,
  Building2,
  AlertTriangle,
  BookOpenCheck,
  CalendarClock,
  BellRing,
  Calculator,
  Sparkles,
} from "lucide-react";
import { ALL_FLASHCARD_DECKS } from "@/config/flashcards.config";

const TOTAL_BUILT_IN_CARDS =
  ALL_FLASHCARD_DECKS.physics.length * 3 +
  ALL_FLASHCARD_DECKS.chemistry.length * 3 +
  ALL_FLASHCARD_DECKS.mathematics.length * 3;

export default function StudyCornerHubPage() {
  const [masteredCount, setMasteredCount] = useState(0);
  const [notesCount, setNotesCount] = useState(0);
  const [pinnedMentorsCount, setPinnedMentorsCount] = useState(0);

  useEffect(() => {
    try {
      const rawStatus = localStorage.getItem("vajra_fc_status_v1");
      if (rawStatus) {
        const parsed = JSON.parse(rawStatus) as Record<string, string>;
        setMasteredCount(Object.values(parsed).filter((v) => v === "mastered").length);
      }
      const rawNotes = localStorage.getItem("vajra_study_short_notes_v2");
      if (rawNotes) {
        const parsedNotes = JSON.parse(rawNotes);
        if (Array.isArray(parsedNotes)) setNotesCount(parsedNotes.length);
      }
      const rawTrio = localStorage.getItem("vajra_faculty_trio_v1");
      if (rawTrio) {
        setPinnedMentorsCount(Object.keys(JSON.parse(rawTrio)).length);
      }
    } catch {}
  }, []);

  const studyApps = [
    {
      href: "/practice",
      title: "NETWORK",
      badge: "Live Community",
      description: "Post tough JEE & engineering problems, share solution thoughts, upvote once per question, and manage your uploads.",
      icon: Share2,
      accent: "text-sky-400 bg-sky-500/15 border-sky-400/30",
    },
    {
      href: "/study-corner/coaching",
      title: "Coaching Options",
      badge: "26+ Institutes",
      description: "Deep-decoded profiles of 26+ offline, hybrid & online coaching institutes with custom logos, founders, cities & ranks.",
      icon: Building2,
      accent: "text-blue-400 bg-blue-500/15 border-blue-400/30",
    },
    {
      href: "/study-corner/mentors",
      title: "Mentors & Guidance",
      badge: "22+ Mentors",
      description: "Detailed analysis of top online mentors (Rohit Nagar, Rohit Shaw, Nova, Ashish Arora, Anup Gupta & more).",
      icon: Compass,
      accent: "text-indigo-400 bg-indigo-500/15 border-indigo-400/30",
    },
    {
      href: "/study-corner/mistake-log",
      title: "Mistake Log",
      badge: "Error Tracker",
      description: "Track conceptual, formula, and silly mistakes from every mock test until they are permanently resolved.",
      icon: AlertTriangle,
      accent: "text-amber-400 bg-amber-500/15 border-amber-400/30",
    },
    {
      href: "/study-corner/syllabus",
      title: "Syllabus",
      badge: "5-Stage Matrix",
      description: "Complete Class 11th & 12th PCM chapter list with Theory, Practice, PYQs, Test & Revision checkboxes.",
      icon: BookOpenCheck,
      accent: "text-emerald-400 bg-emerald-500/15 border-emerald-400/30",
    },
    {
      href: "/study-corner/schedule",
      title: "Schedule & Time Table",
      badge: "Day/Week/Month/Yr",
      description: "Mini Google Calendar planner to create, edit, and track study blocks across day, week, month & year views.",
      icon: CalendarClock,
      accent: "text-cyan-400 bg-cyan-500/15 border-cyan-400/30",
    },
    {
      href: "/study-corner/updates",
      title: "Latest Updates",
      badge: "AI Daily Scan",
      description: "Live AI-scanned exam alerts, registration windows, and pattern updates across all major engineering entrances.",
      icon: BellRing,
      accent: "text-rose-400 bg-rose-500/15 border-rose-400/30",
    },
    {
      href: "/study-corner/predictors",
      title: "Predictors",
      badge: "17 Exams + Colleges",
      description: "Interactive score slider with shift difficulty & custom college/branch watchlist (NIT Warangal, IITs, BITS, EAPCET & more).",
      icon: Calculator,
      accent: "text-violet-400 bg-violet-500/15 border-violet-400/30",
    },
    {
      href: "/study-corner/flashcards",
      title: "Chapter Flashcards",
      badge: `${masteredCount}/${TOTAL_BUILT_IN_CARDS} Mastered`,
      description: "3D active-recall formula, concept, and exam-trap decks across Physics, Chemistry & Maths.",
      icon: Layers,
      accent: "text-sky-400 bg-sky-500/15 border-sky-400/30",
    },
    {
      href: "/study-corner/notes",
      title: "Short Notes",
      badge: `${notesCount} Saved`,
      description: "Quick KaTeX formulas, inorganic exceptions, and chapter-tagged revision cards.",
      icon: StickyNote,
      accent: "text-teal-400 bg-teal-500/15 border-teal-400/30",
    },
    {
      href: "/study-corner/faculty",
      title: "Best Online Faculty",
      badge: `${pinnedMentorsCount}/3 Trio Pinned`,
      description: "Compare India's top online JEE Physics, Chemistry & Mathematics educators.",
      icon: GraduationCap,
      accent: "text-indigo-400 bg-indigo-500/15 border-indigo-400/30",
    },
    {
      href: "/study-corner/books",
      title: "Reference Books",
      badge: "Curated",
      description: "Best books by subject & difficulty level (HCV, Cengage, Arihant, Balaji, GRB, MTG).",
      icon: BookMarked,
      accent: "text-purple-400 bg-purple-500/15 border-purple-400/30",
    },
    {
      href: "/study-corner/timer",
      title: "Focus Timer & Stopwatch",
      badge: "Exam Sprints",
      description: "Pomodoro & 3-hour exam-condition focus timer for distraction-free study.",
      icon: Timer,
      accent: "text-orange-400 bg-orange-500/15 border-orange-400/30",
    },
    {
      href: "/study-corner/exam-guide",
      title: "Exam Guide",
      badge: "17 Exams",
      description: "Patterns, marking schemes, and eligibility for major Indian engineering entrance exams.",
      icon: Sparkles,
      accent: "text-pink-400 bg-pink-500/15 border-pink-400/30",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Study Corner</h1>
        <p className="text-sm text-slate-400 mt-1">
          Your complete preparation ecosystem: NETWORK, 26+ Coaching Institutes, 22+ Mentors, 5-Stage Syllabus, Calendar Planner, AI Updates &amp; 17-Exam Predictors.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {studyApps.map((app) => {
          const Icon = app.icon;
          return (
            <Link
              key={app.href}
              href={app.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1424] p-5 hover:border-sky-400/40 hover:bg-[#10192E] transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${app.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                    {app.badge}
                  </span>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white group-hover:text-sky-300 transition">
                    {app.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {app.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs font-semibold text-sky-400 group-hover:translate-x-0.5 transition-transform">
                Open <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}