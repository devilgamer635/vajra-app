"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Layers,
  Network,
  StickyNote,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllFlashcards,
  fetchAllMindMaps,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
} from "@/lib/study-vault/client";
import type {
  ChapterProgressRecord,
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
}

export default function StudyCornerHubPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [flashcards, setFlashcards] = useState<VaultFlashcard[]>([]);
  const [notesTopics, setNotesTopics] = useState<VaultShortNoteTopic[]>([]);
  const [mindMaps, setMindMaps] = useState<VaultMindMap[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgressRecord>>({});

  useEffect(() => {
    let active = true;
    (async () => {
      const [chs, fcs, nts, mms, prog] = await Promise.all([
        fetchAllChapters(),
        fetchAllFlashcards(),
        fetchAllShortNoteTopics(),
        fetchAllMindMaps(),
        loadGlobalProgress(),
      ]);
      if (!active) return;
      setChapters(chs);
      setFlashcards(fcs);
      setNotesTopics(nts);
      setMindMaps(mms);
      setProgressMap(prog);
    })();
    return () => {
      active = false;
    };
  }, []);

  const importantCardsCount = useMemo(
    () => flashcards.filter((c) => c.is_important).length,
    [flashcards]
  );

  const masteredCardsCount = useMemo(
    () => Object.values(progressMap).reduce((acc, p) => acc + (p.mastered_card_keys?.length ?? 0), 0),
    [progressMap]
  );

  const studyItems: HubItem[] = [
    {
      href: "/study-corner/flashcards",
      title: "Flashcards Vault",
      badge: `${flashcards.length} Cards ? ${importantCardsCount} Gold`,
      description: "Every chapter deck with gold high-yield cards, star ratings, bookmarks, and mastery tracking.",
      icon: Layers,
      accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    },
    {
      href: "/study-corner/notes",
      title: "Short Notes",
      badge: `${notesTopics.length} Topics`,
      description: "Notebook-style concise points, key values, and synced topic checkboxes across modules.",
      icon: StickyNote,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    },
    {
      href: "/study-corner/mind-maps",
      title: "Mind Maps",
      badge: mindMaps.length > 0 ? `${mindMaps.length} Maps` : "Coming Soon",
      description: "Structured concept branches and formulas synced with your global chapter tracker.",
      icon: Network,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
    {
      href: "/study-corner/mistake-log",
      title: "Mistake Log",
      badge: "Error Tracker",
      description: "Log conceptual, formula, and calculation mistakes from mock tests until resolved.",
      icon: AlertTriangle,
      accent: "text-rose-300 bg-rose-500/15 border-rose-400/35",
    },
    {
      href: "/study-corner/ncert",
      title: "NCERT Go-Through",
      badge: `${chapters.length} Chapters`,
      description: "Class 11 & 12 chapter counts per subject with direct official NCERT chapter PDF links.",
      icon: BookOpenCheck,
      accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Study Hub</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Flashcards, Short Notes, Mind Maps, Mistake Log, and NCERT.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-base sm:text-lg font-bold text-white">{chapters.length}</p>
            <p className="text-[11px] text-slate-400">Chapters</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-base sm:text-lg font-bold text-amber-300">{importantCardsCount}</p>
            <p className="text-[11px] text-slate-400">Gold Cards</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-base sm:text-lg font-bold text-emerald-300">{masteredCardsCount}</p>
            <p className="text-[11px] text-slate-400">Mastered</p>
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">Study Corner</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Core revision tools synced with your global syllabus progress.
          </p>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {studyItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 hover:border-sky-400/45 hover:bg-[#101a30] transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="truncate rounded-full border border-slate-700/80 bg-zinc-950/85 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-sky-300 transition">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 line-clamp-3">
                      {item.description}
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
      </section>
    </div>
  );
}
