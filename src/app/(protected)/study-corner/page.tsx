"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Timer,
  GraduationCap,
  BookMarked,
  StickyNote,
  Compass,
  Trophy,
  AlertCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { ALL_FLASHCARD_DECKS } from "@/config/flashcards.config";

const TOTAL_BUILT_IN_CARDS =
  ALL_FLASHCARD_DECKS.physics.length * 3 +
  ALL_FLASHCARD_DECKS.chemistry.length * 3 +
  ALL_FLASHCARD_DECKS.mathematics.length * 3;

export default function StudyCornerHubPage() {
  const [masteredCount, setMasteredCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [notesCount, setNotesCount] = useState(0);
  const [pinnedMentorsCount, setPinnedMentorsCount] = useState(0);

  useEffect(() => {
    try {
      const rawStatus = localStorage.getItem("vajra_fc_status_v1");
      if (rawStatus) {
        const parsed = JSON.parse(rawStatus) as Record<string, string>;
        const vals = Object.values(parsed);
        setMasteredCount(vals.filter((v) => v === "mastered").length);
        setReviewCount(vals.filter((v) => v === "review").length);
      }

      const rawNotes = localStorage.getItem("vajra_study_short_notes_v2");
      if (rawNotes) {
        const parsedNotes = JSON.parse(rawNotes);
        if (Array.isArray(parsedNotes)) setNotesCount(parsedNotes.length);
      }

      const rawTrio = localStorage.getItem("vajra_faculty_trio_v1");
      if (rawTrio) {
        const parsedTrio = JSON.parse(rawTrio) as Record<string, string>;
        setPinnedMentorsCount(Object.keys(parsedTrio).length);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const studyApps = [
    {
      href: "/study-corner/flashcards",
      title: "Chapter Flashcards",
      badge: `${masteredCount}/${TOTAL_BUILT_IN_CARDS} Mastered`,
      description:
        "3D active-recall formula, concept, and exam-trap decks across all 87 chapters of Class 11th & 12th Physics, Chemistry & Maths with spaced-repetition tracking.",
      icon: Layers,
      accent: "text-sky-400 bg-sky-500/15 border-sky-400/30",
    },
    {
      href: "/study-corner/notes",
      title: "Short Notes & Mistake Log",
      badge: `${notesCount} Saved`,
      description:
        "Log mock-test mistakes, KaTeX formulas & inorganic exceptions tagged to any of the 87 chapters—and promote them straight into Flashcards.",
      icon: StickyNote,
      accent: "text-cyan-400 bg-cyan-500/15 border-cyan-400/30",
    },
    {
      href: "/study-corner/faculty",
      title: "Best Online Faculty",
      badge: `${pinnedMentorsCount}/3 Trio Pinned`,
      description:
        "Compare India's top online JEE Physics, Chemistry & Mathematics educators by qualifications, teaching style, target level & demo lectures.",
      icon: GraduationCap,
      accent: "text-indigo-400 bg-indigo-500/15 border-indigo-400/30",
    },
    {
      href: "/study-corner/timer",
      title: "Focus Timer & Stopwatch",
      badge: "Exam Sprints",
      description:
        "Distraction-free study timer with 25m Pomodoro, 50m Deep Block, 90m Subject Sprint, and 180m Full Exam simulation modes.",
      icon: Timer,
      accent: "text-emerald-400 bg-emerald-500/15 border-emerald-400/30",
    },
    {
      href: "/study-corner/books",
      title: "Best Books Library",
      badge: "Categorized",
      description:
        "Subject-wise book recommendations organized into Theory & Foundation, JEE Main Practice, JEE Advanced Problem Solving & PYQs.",
      icon: BookMarked,
      accent: "text-amber-400 bg-amber-500/15 border-amber-400/30",
    },
    {
      href: "/study-corner/exam-guide",
      title: "Know the Exam",
      badge: "6 Exams",
      description:
        "Complete pattern, marking scheme, syllabus weightage & target score breakdown for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
      icon: Compass,
      accent: "text-violet-400 bg-violet-500/15 border-violet-400/30",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16 pt-1">
      <div className="space-y-4 border-b border-slate-800 pb-5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-sky-400" />
              Study Corner Command Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              87-chapter active recall, mistake-to-flashcard pipeline, educator comparison &amp; exam-sprint focus tools
            </p>
          </div>
        </div>

        {/* Live Revision Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3 flex items-center gap-3">
            <Trophy className="h-5 w-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Mastered Cards</p>
              <p className="font-display text-base font-bold text-white">
                {masteredCount} <span className="text-xs font-normal text-slate-500">/ {TOTAL_BUILT_IN_CARDS}</span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Needs Revision</p>
              <p className="font-display text-base font-bold text-white">{reviewCount} Cards</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3 flex items-center gap-3">
            <StickyNote className="h-5 w-5 text-cyan-400 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Mistake Log</p>
              <p className="font-display text-base font-bold text-white">{notesCount} Entries</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3 flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">PCM Mentor Trio</p>
              <p className="font-display text-base font-bold text-white">{pinnedMentorsCount} / 3 Pinned</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {studyApps.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-5 hover:border-sky-400/45 hover:-translate-y-0.5 transition shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={"flex h-11 w-11 items-center justify-center rounded-xl border " + item.accent}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                Open Tool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
