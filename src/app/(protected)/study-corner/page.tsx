"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  StickyNote,
  Network,
  BookOpenCheck,
  CalendarClock,
  CheckSquare,
  BarChart3,
  Calculator,
  Building2,
  GraduationCap,
  BookMarked,
  Compass,
  Share2,
  ExternalLink,
  Timer,
  BellRing,
  AlertTriangle,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllFlashcards,
  fetchAllMindMaps,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
  saveChapterProgress,
  triggerCelebration,
} from "@/lib/study-vault/client";
import type {
  ProgressMap,
  StudyChapter,
  VaultFlashcard,
  VaultMindMap,
  VaultShortNoteTopic,
  VaultSubject,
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
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [selectedMapSlug, setSelectedMapSlug] = useState<string>("");
  const [ncertSubject, setNcertSubject] = useState<VaultSubject>("physics");
  const [ncertClass, setNcertClass] = useState<11 | 12>(11);

  useEffect(() => {
    let active = true;
    (async () => {
      const [chs, fcs, tps, mms, prog] = await Promise.all([
        fetchAllChapters(),
        fetchAllFlashcards(),
        fetchAllShortNoteTopics(),
        fetchAllMindMaps(),
        loadGlobalProgress(),
      ]);
      if (!active) return;
      setChapters(chs);
      setFlashcards(fcs);
      setNotesTopics(tps);
      setMindMaps(mms);
      setProgressMap(prog);
      if (chs.length > 0) {
        setSelectedMapSlug((prev) => prev || chs[0].slug);
      }
    })();

    const onProg = (e: Event) => {
      const detail = (e as CustomEvent<ProgressMap>).detail;
      if (detail && active) setProgressMap(detail);
    };
    window.addEventListener("virtus:progress-updated", onProg);
    return () => {
      active = false;
      window.removeEventListener("virtus:progress-updated", onProg);
    };
  }, []);

  const importantCardsCount = useMemo(
    () => flashcards.filter((c) => c.is_important).length,
    [flashcards]
  );

  const masteredCardsCount = useMemo(
    () =>
      Object.values(progressMap).reduce(
        (acc, p) => acc + (p.mastered_card_keys?.length ?? 0),
        0
      ),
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
      href: "#mind-maps-vault",
      title: "Mind Maps",
      badge: `${mindMaps.length} Maps`,
      description: "Structured concept branches and formulas synced with your global chapter tracker.",
      icon: Network,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
    {
      href: "#ncert-go-through",
      title: "NCERT Go-Through",
      badge: `${chapters.length} Chapters`,
      description: "Class 11 & 12 chapter counts per subject with direct official NCERT chapter PDF links.",
      icon: BookOpenCheck,
      accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
    },
  ];

  const trackingItems: HubItem[] = [
    {
      href: "/study-corner/schedule",
      title: "Scheduling & Timetable",
      badge: "Day / Week / Month",
      description: "Plan and track daily study blocks and revision timetables across day, week, month, and year views.",
      icon: CalendarClock,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
    {
      href: "/study-corner/syllabus",
      title: "Global Syllabus Tracker",
      badge: "5-Stage Sync",
      description: "Track Theory, Practice, PYQs, Test, and Revision synced with Flashcards, Notes, and Mind Maps.",
      icon: CheckSquare,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    },
    {
      href: "/study-corner/timer",
      title: "Focus Timer",
      badge: "Pomodoro & Exam",
      description: "Distraction-free focus sprints and full exam timers with automatic study-time gem rewards.",
      icon: Timer,
      accent: "text-orange-300 bg-orange-500/15 border-orange-400/35",
    },
    {
      href: "/study-corner/mistake-log",
      title: "Mistake Log",
      badge: "Error Tracker",
      description: "Log conceptual, formula, and calculation mistakes from mock tests until resolved.",
      icon: AlertTriangle,
      accent: "text-rose-300 bg-rose-500/15 border-rose-400/35",
    },
  ];

  const analysisItems: HubItem[] = [
    {
      href: "/mock",
      title: "Performance & Mock Tests",
      badge: "Custom & Full",
      description: "Generate flexible question counts per exam with exam-accurate rules and non-repetitive questions.",
      icon: BarChart3,
      accent: "text-indigo-300 bg-indigo-500/15 border-indigo-400/35",
    },
    {
      href: "/study-corner/predictors",
      title: "Exam & College Predictors",
      badge: "Category + Quota",
      description: "Rank and college predictions adjusted by Caste/Category, Home State, and Female Quota.",
      icon: Calculator,
      accent: "text-violet-300 bg-violet-500/15 border-violet-400/35",
    },
    {
      href: "/study-corner/updates",
      title: "Exam Alerts & Updates",
      badge: "Live Feed",
      description: "Important exam dates, registration windows, and official pattern announcements.",
      icon: BellRing,
      accent: "text-pink-300 bg-pink-500/15 border-pink-400/35",
    },
  ];

  const worldItems: HubItem[] = [
    {
      href: "/study-corner/coaching",
      title: "Coaching Institutes",
      badge: "Offline & Online",
      description: "Compare offline, hybrid, and online coaching options with key details and focus areas.",
      icon: Building2,
      accent: "text-blue-300 bg-blue-500/15 border-blue-400/35",
    },
    {
      href: "/study-corner/faculty",
      title: "Teachers & Faculty",
      badge: "PCM Educators",
      description: "Explore top Physics, Chemistry, and Mathematics faculty and teaching styles.",
      icon: GraduationCap,
      accent: "text-indigo-300 bg-indigo-500/15 border-indigo-400/35",
    },
    {
      href: "/study-corner/books",
      title: "Reference Books",
      badge: "Curated List",
      description: "Subject-wise reference books and practice guides mapped by difficulty.",
      icon: BookMarked,
      accent: "text-purple-300 bg-purple-500/15 border-purple-400/35",
    },
    {
      href: "/study-corner/mentors",
      title: "Mentors & Guidance",
      badge: "Strategy & Prep",
      description: "Structured guidance and preparation playbooks from experienced mentors.",
      icon: Compass,
      accent: "text-teal-300 bg-teal-500/15 border-teal-400/35",
    },
    {
      href: "/practice",
      title: "Community & Network",
      badge: "Peer Q&A",
      description: "Discuss tough problems, share solution approaches, and learn with peers.",
      icon: Share2,
      accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    },
  ];

  const chapterById = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters]
  );

  const hydratedMaps = useMemo(
    () =>
      mindMaps
        .map((m) => {
          const ch = chapterById.get(m.chapter_id);
          if (!ch) return null;
          return { ...m, chapter: ch };
        })
        .filter((x): x is VaultMindMap & { chapter: StudyChapter } => Boolean(x)),
    [mindMaps, chapterById]
  );

  const activeMap =
    hydratedMaps.find((m) => m.chapter.slug === selectedMapSlug) ?? hydratedMaps[0] ?? null;

  const subjectCounts = useMemo(() => {
    const subs: VaultSubject[] = ["physics", "chemistry", "mathematics"];
    return subs.map((sub) => {
      const c11 = chapters.filter((c) => c.subject === sub && c.class_level === 11).length;
      const c12 = chapters.filter((c) => c.subject === sub && c.class_level === 12).length;
      return { subject: sub, c11, c12, total: c11 + c12 };
    });
  }, [chapters]);

  const filteredNcertChapters = useMemo(
    () =>
      chapters.filter(
        (c) => c.subject === ncertSubject && c.class_level === ncertClass
      ),
    [chapters, ncertSubject, ncertClass]
  );

  const handleMarkMindMapReviewed = async (slug: string, title: string) => {
    const next = await saveChapterProgress(slug, (prev) => ({
      ...prev,
      mindmap_reviewed: true,
      syllabus_stages: { ...prev.syllabus_stages, theory: true },
    }));
    setProgressMap(next);
    triggerCelebration({
      title: `Mind Map Reviewed: ${title}`,
      subtitle: "Synced with Global Syllabus Tracker",
      type: "milestone",
    });
  };

  const renderSection = (heading: string, subtitle: string, items: HubItem[]) => (
    <section className="space-y-3">
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">{heading}</h2>
        <p className="text-xs sm:text-sm text-slate-400">{subtitle}</p>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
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
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Study Hub</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Organized into Study, Tracking, Analysis, and World with live vault sync.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-base sm:text-lg font-bold text-white">{chapters.length}</p>
            <p className="text-[11px] text-slate-400">Chapters</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-base sm:text-lg font-bold text-sky-300">{flashcards.length}</p>
            <p className="text-[11px] text-slate-400">Flashcards</p>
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

      {renderSection(
        "1. Study",
        "Flashcards Vault, Short Notes, Mind Maps, and NCERT Go-Through.",
        studyItems
      )}

      {renderSection(
        "2. Tracking",
        "Scheduling, Timetable, Global Syllabus Tracker, Focus Timer, and Mistake Log.",
        trackingItems
      )}

      {renderSection(
        "3. Analysis",
        "Performance analytics, mock tests, rank/college predictors, and exam alerts.",
        analysisItems
      )}

      {renderSection(
        "4. World",
        "Coaching institutes, teachers, reference books, mentors, and peer community.",
        worldItems
      )}

      {/* Mind Maps Section */}
      <section
        id="mind-maps-vault"
        className="rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 sm:p-6 space-y-4 scroll-mt-20"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Mind Maps</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Chapter concept branches and formulas synced with your global syllabus progress.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {hydratedMaps.length > 0 && (
              <select
                value={activeMap?.chapter.slug ?? ""}
                onChange={(e) => setSelectedMapSlug(e.target.value)}
                className="w-full sm:w-auto rounded-xl border border-slate-700 bg-zinc-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
              >
                {hydratedMaps.map((m) => (
                  <option key={m.chapter.slug} value={m.chapter.slug}>
                    {m.chapter.subject.toUpperCase()} ? Class {m.chapter.class_level} ? {m.chapter.title}
                  </option>
                ))}
              </select>
            )}
            {activeMap && (
              <button
                type="button"
                onClick={() => handleMarkMindMapReviewed(activeMap.chapter.slug, activeMap.chapter.title)}
                className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition"
              >
                {progressMap[activeMap.chapter.slug]?.mindmap_reviewed
                  ? "Reviewed & Synced"
                  : "Mark Reviewed & Sync"}
              </button>
            )}
          </div>
        </div>

        {!activeMap ? (
          <p className="text-xs text-slate-400">Loading chapter mind maps...</p>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-4">
              <p className="text-sm sm:text-base font-bold text-white">
                {activeMap.nodes.find((n) => n.type === "root")?.label ?? activeMap.chapter.title}
              </p>
              <p className="text-xs text-slate-300 mt-1">
                {activeMap.nodes.find((n) => n.type === "root")?.detail ?? "Core chapter structure"}
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {activeMap.nodes
                .filter((n) => n.type === "branch")
                .map((branch) => {
                  const leaves = activeMap.nodes.filter(
                    (n) => n.type === "leaf" && n.parentId === branch.id
                  );
                  return (
                    <div
                      key={branch.id}
                      className="rounded-xl border border-slate-800 bg-zinc-950/85 p-4 space-y-2.5"
                    >
                      <p className="text-xs sm:text-sm font-semibold text-sky-300">{branch.label}</p>
                      {branch.detail && (
                        <p className="text-xs text-slate-400 leading-relaxed">{branch.detail}</p>
                      )}
                      {leaves.length > 0 && (
                        <ul className="space-y-1.5 border-t border-slate-800/80 pt-2.5 text-xs text-slate-200">
                          {leaves.map((lf) => (
                            <li key={lf.id} className="leading-snug">
                              <span className="font-medium text-white">{lf.label}</span>
                              {lf.detail ? ` ? ${lf.detail}` : ""}
                              {lf.formula ? ` (${lf.formula})` : ""}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </section>

      {/* NCERT Go-Through Section */}
      <section
        id="ncert-go-through"
        className="rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 sm:p-6 space-y-5 scroll-mt-20"
      >
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">NCERT Go-Through</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Chapter counts by subject for Class 11 &amp; Class 12 with direct links to the official NCERT chapter PDFs.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {subjectCounts.map((s) => (
            <div
              key={s.subject}
              className="rounded-xl border border-slate-800 bg-zinc-950/85 p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">{s.subject}</p>
                <p className="text-lg font-bold text-white mt-0.5">{s.total} Chapters</p>
              </div>
              <div className="text-right text-xs text-slate-300">
                <p>Class 11: <span className="font-semibold text-sky-300">{s.c11}</span></p>
                <p>Class 12: <span className="font-semibold text-emerald-300">{s.c12}</span></p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["physics", "chemistry", "mathematics"] as VaultSubject[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setNcertSubject(sub)}
                className={
                  ncertSubject === sub
                    ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 capitalize"
                    : "rounded-xl border border-slate-800 bg-zinc-950 px-3.5 py-1.5 text-xs text-slate-300 hover:text-white capitalize"
                }
              >
                {sub}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {([11, 12] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setNcertClass(cls)}
                className={
                  ncertClass === cls
                    ? "rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
                    : "rounded-xl border border-slate-800 bg-zinc-950 px-3.5 py-1.5 text-xs text-slate-300 hover:text-white"
                }
              >
                Class {cls}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNcertChapters.map((ch) =>
            ch.ncert_pdf_url ? (
              <a
                key={ch.slug}
                href={ch.ncert_pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-zinc-950/80 px-4 py-3 hover:border-sky-400/45 hover:bg-zinc-900/90 transition"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300">
                    {ch.chapter_number}. {ch.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">{ch.ncert_book_part}</p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-sky-400" />
              </a>
            ) : (
              <div
                key={ch.slug}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-zinc-950/60 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-semibold text-slate-300">
                    {ch.chapter_number}. {ch.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">{ch.ncert_book_part}</p>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
