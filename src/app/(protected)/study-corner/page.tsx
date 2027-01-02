"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Brain,
  Flame,
  Gem,
  Headphones,
  Layers,
  Network,
  Sparkles,
  StickyNote,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllFlashcards,
  fetchAllMindMaps,
  fetchAllShortNoteTopics,
} from "@/lib/study-vault/client";
import type {
  StudyChapter,
  VaultFlashcard,
  VaultMindMap,
  VaultShortNoteTopic,
} from "@/lib/study-vault/types";

interface HubItem {
  href: string;
  title: string;
  badge: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  featured?: boolean;
}

export default function StudyHubPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [flashcards, setFlashcards] = useState<VaultFlashcard[]>([]);
  const [notesTopics, setNotesTopics] = useState<VaultShortNoteTopic[]>([]);
  const [mindMaps, setMindMaps] = useState<VaultMindMap[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const [chs, fcs, nts, mms] = await Promise.all([
        fetchAllChapters(),
        fetchAllFlashcards(),
        fetchAllShortNoteTopics(),
        fetchAllMindMaps(),
      ]);
      if (!active) return;
      setChapters(chs);
      setFlashcards(fcs);
      setNotesTopics(nts);
      setMindMaps(mms);
    })();
    return () => {
      active = false;
    };
  }, []);

  const importantCardsCount = useMemo(
    () => flashcards.filter((c) => c.is_important).length,
    [flashcards]
  );

  const studyItems: HubItem[] = [
    {
      href: "/study-corner/mastery",
      title: "Mastery Hub (87 Chapters)",
      badge: "9 PCM Labs · Cheat Sheets",
      description:
        "All-in-one chapter mastery with 9 interactive Physics/Chem/Maths canvas labs, 1-page printable cheat sheets, and rapid revision.",
      icon: Brain,
      accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/40",
      featured: true,
    },
    {
      href: "/daily-5",
      title: "VAJRA Daily 5 Gauntlet",
      badge: "+25 Gems Daily",
      description: "Global daily 5-PYQ sprint shared across India with live speed rankings and +10 perfect-score bonus.",
      icon: Flame,
      accent: "text-amber-300 bg-amber-500/15 border-amber-400/40",
    },
    {
      href: "/store",
      title: "VAJRA Gem Store",
      badge: "Freezes & Themes",
      description: "Spend Gems on auto Streak Freezes, glowing Leaderboard Frames, Rank Titles, and Custom App Themes.",
      icon: Gem,
      accent: "text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/40",
    },
    {
      href: "/study-corner/formula-sprint",
      title: "Formula Fill-in-Blank Sprint",
      badge: "2-Min Active Recall",
      description: "Rapid-fire 45-formula JEE PCM blitzer with combo multipliers, keyboard shortcuts & +20 Gem rewards.",
      icon: Zap,
      accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    },
    {
      href: "/study-corner/study-rooms",
      title: "Co-Study Pomodoro Rooms",
      badge: "Live Squad Focus",
      description: "Join silent focus rooms or private friend squads with live timers, quiet cheers & +20 Squad Bonus Gems.",
      icon: Headphones,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    },
    {
      href: "/study-corner/flashcards",
      title: "Flashcards Vault",
      badge: `${flashcards.length} Cards · ${importantCardsCount} Gold`,
      description:
        "Chapter-wise active recall decks with crisp KaTeX formulas, gold high-yield cards, bookmarks, and mastery tracking.",
      icon: Layers,
      accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    },
    {
      href: "/study-corner/notes",
      title: "Short Notes",
      badge: `${notesTopics.length} Topics`,
      description:
        "Concise formula sheets, key constants, exam traps, and revision checklists synced across your syllabus.",
      icon: StickyNote,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    },
    {
      href: "/study-corner/mind-maps",
      title: "Mind Maps",
      badge: mindMaps.length > 0 ? `${mindMaps.length} Maps` : "Visual Flow",
      description:
        "Interactive concept maps connecting chapter formulas, laws, and problem-solving pathways.",
      icon: Network,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
    {
      href: "/study-corner/mistake-log",
      title: "Mistake Log & SRS",
      badge: "Spaced Repetition",
      description:
        "Capture conceptual, formula, and silly mistakes from mocks and PYQs with scheduled 1d / 3d / 7d review drills.",
      icon: AlertTriangle,
      accent: "text-rose-300 bg-rose-500/15 border-rose-400/35",
    },
    {
      href: "/study-corner/ncert",
      title: "NCERT Go-Through & Drills",
      badge: chapters.length > 0 ? `${chapters.length} Chapters` : "Class 11 & 12",
      description:
        "Official Class 11 & 12 NCERT chapter PDFs paired with line-by-line active recall & exception hunter drills.",
      icon: BookOpenCheck,
      accent: "text-teal-300 bg-teal-500/15 border-teal-400/35",
    },
    {
      href: "/study-corner/bitsat-sprint",
      title: "BITSAT Eng & LR Sprint",
      badge: "Daily 10-Min Drill",
      description:
        "High-speed English Proficiency & Logical Reasoning sprints built specifically to maximize BITSAT score.",
      icon: Zap,
      accent: "text-violet-300 bg-violet-500/15 border-violet-400/35",
    },
    {
      href: "/study-corner/battles",
      title: "1v1 & Group PYQ Battles",
      badge: "Live Timed Arena",
      description:
        "Challenge friends or race squad benchmarks in rapid 5-question PCM duels with +4 / -1 scoring and 30s tricks.",
      icon: Swords,
      accent: "text-orange-300 bg-orange-500/15 border-orange-400/35",
    },
    {
      href: "/study-corner/leagues",
      title: "Weekly Accuracy League",
      badge: "Bronze → Vajra Elite",
      description:
        "Climb weekly accuracy and consistency tiers with verified streaks, mastery XP, and anti-spam protection.",
      icon: Trophy,
      accent: "text-yellow-300 bg-yellow-500/15 border-yellow-400/35",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6 space-y-6 vajra-page-enter">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Study Corner
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Every revision tool in one place — Mastery Hub, Flashcards, Short Notes, Mind Maps, NCERT Drills, BITSAT Sprint, PYQ Battles, and Leagues.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
          <Sparkles className="h-3.5 w-3.5" /> {studyItems.length} Study Apps Active
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {studyItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex flex-col justify-between rounded-2xl border bg-[#0b1122]/90 p-4 sm:p-5 vajra-card-lift ${
                item.featured
                  ? "border-cyan-400/45 shadow-lg shadow-cyan-500/10 sm:col-span-2 lg:col-span-1"
                  : "border-slate-800/90 hover:border-sky-400/45"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700/80 bg-[#070b17] px-2.5 py-0.5 text-[10px] font-semibold text-slate-300">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 group-hover:gap-2.5 transition-all">
                <span>Open Tool</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
