"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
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
      href: "/study-corner/flashcards",
      title: "Flashcards Vault",
      badge: `${flashcards.length} Cards · ${importantCardsCount} Gold`,
      description: "Chapter-wise active recall decks with gold high-yield cards, bookmarks, and mastery tracking.",
      icon: Layers,
      accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    },
    {
      href: "/study-corner/notes",
      title: "Short Notes",
      badge: `${notesTopics.length} Topics`,
      description: "Concise formula sheets, key constants, and revision checklists synced across your syllabus.",
      icon: StickyNote,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    },
    {
      href: "/study-corner/mind-maps",
      title: "Mind Maps",
      badge: mindMaps.length > 0 ? `${mindMaps.length} Maps` : "Coming Soon",
      description: "Visual concept maps connecting chapter formulas, laws, and problem-solving pathways.",
      icon: Network,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
    {
      href: "/study-corner/mistake-log",
      title: "Mistake Log",
      badge: "Error Tracker",
      description: "Capture conceptual, formula, and silly mistakes from mocks and PYQs until mastered.",
      icon: AlertTriangle,
      accent: "text-rose-300 bg-rose-500/15 border-rose-400/35",
    },
    {
      href: "/study-corner/ncert",
      title: "NCERT Go-Through",
      badge: chapters.length > 0 ? `${chapters.length} Chapters` : "Class 11 & 12",
      description: "Complete Class 11 & 12 Physics, Chemistry, and Maths NCERT chapters with direct official PDF links.",
      icon: BookOpenCheck,
      accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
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
        <p className="text-xs sm:text-sm text-slate-400">
          Your core revision workspace: Flashcards, Short Notes, Mind Maps, Mistake Log, and NCERT Go-Through.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {studyItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-5 hover:border-cyan-400/45 hover:bg-[#101a30] transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="truncate rounded-full border border-slate-700/80 bg-[#070b14] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h2 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                Open <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
