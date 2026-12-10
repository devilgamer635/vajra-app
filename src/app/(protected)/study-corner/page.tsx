// ===== [SECTION: APP / protected / study-corner / page] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Layers,
  StickyNote,
  Compass,
  BookMarked,
  GraduationCap,
  Timer,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  Sparkles,
} from "lucide-react";
import { ALL_FLASHCARD_DECKS } from "@/config/flashcards.config";
import type { SubjectSlug } from "@/config/syllabus.config";

type StudyTool = "flashcards" | "notes" | "exam-guide" | "books" | "faculty" | "timer";

interface ShortNote {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  title: string;
  body: string;
}

const NOTES_STORAGE_KEY = "vajra_study_short_notes_v2";

const TOOL_CARDS: {
  id: StudyTool;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "flashcards",
    title: "Flashcards",
    subtitle: "All 87 chapters (11th & 12th PCM) interactive formula & revision decks",
    badge: "87 Chapters",
    icon: Layers,
  },
  {
    id: "notes",
    title: "Short Notes",
    subtitle: "Personal mistake logs, exceptions & crisp one-line reminders",
    badge: "Personal",
    icon: StickyNote,
  },
  {
    id: "exam-guide",
    title: "Know the Exam",
    subtitle: "Patterns, marking, eligibility & target scores for all 6 exams",
    badge: "6 Exams",
    icon: Compass,
  },
  {
    id: "books",
    title: "Best Books",
    subtitle: "Top-recommended theory, problem & PYQ books for JEE",
    badge: "Curated",
    icon: BookMarked,
  },
  {
    id: "faculty",
    title: "Best Faculty",
    subtitle: "Renowned JEE educators & subject-wise learning strategy",
    badge: "Mentors",
    icon: GraduationCap,
  },
  {
    id: "timer",
    title: "Study Timer",
    subtitle: "25m Pomodoro, 50m Deep Focus & 180m Full Mock sprint clock",
    badge: "Focus",
    icon: Timer,
  },
];

const EXAM_GUIDES = [
  {
    name: "JEE Main (NTA)",
    pattern: "75 Qs (25 Phy + 25 Chem + 25 Maths) · 300 Marks · 180 Mins",
    marking: "+4 Correct / -1 Incorrect (both MCQ & Numerical)",
    tip: "Target 99+ percentile (~185–210 marks) by mastering NCERT Chemistry + high-weightage Physics/Maths PYQs.",
  },
  {
    name: "JEE Advanced (IIT)",
    pattern: "Paper 1 & Paper 2 · 3 Hours Each · Multi-Concept Format",
    marking: "Single (+3/-1), Multi-Correct (+4/-2 partial), Numerical (+4/0)",
    tip: "Focus on deep conceptual derivations, multi-chapter links, and zero guesswork on negative sections.",
  },
  {
    name: "BITSAT (BITS Pilani)",
    pattern: "130 Qs (Phy 30, Chem 30, Eng & LR 30, Maths 40) · 390 Marks · 180 Mins",
    marking: "+3 Correct / -1 Incorrect",
    tip: "Speed is everything (~80 sec/question). Keep formulas at your fingertips and avoid getting stuck.",
  },
  {
    name: "TG EAPCET & MHT CET",
    pattern: "160 Qs (TG EAPCET) / 150 Qs (MHT CET) · 180 Mins",
    marking: "+1 Correct / 0 Negative Marking",
    tip: "Zero negative marking means 100% attempt rate is mandatory. Prioritize speed in Maths and NCERT facts.",
  },
];

const BEST_BOOKS = [
  {
    subject: "Physics",
    items: [
      "Concepts of Physics Vol. 1 & 2 — H.C. Verma (Core concepts & foundational numericals)",
      "Understanding Physics Series — D.C. Pandey (JEE Main & Advanced graded exercises)",
      "Problems in General Physics — I.E. Irodov (Selected mechanics & electromagnetism for Top 1000 rankers)",
    ],
  },
  {
    subject: "Chemistry",
    items: [
      "NCERT Class 11 & 12 Textbooks (Non-negotiable bible for Inorganic & Organic Chemistry)",
      "Physical Chemistry — N. Awasthi (Structured Level 1, 2 & 3 numerical practice)",
      "Organic Chemistry — M.S. Chouhan (Reaction mechanism & stereochemistry mastery)",
    ],
  },
  {
    subject: "Mathematics",
    items: [
      "Cengage / Arihant Skills in Mathematics Series (Coordinate, Calculus, Algebra & Vectors)",
      "Advanced Problems in Mathematics — Vikas Gupta (Black Book for high-level Calculus & Algebra)",
      "45+ Years Chapter-wise JEE PYQ Archive (Essential for pattern recognition)",
    ],
  },
];

const BEST_FACULTY = [
  {
    subject: "Physics Mentors",
    mentors: "Ashish Arora (Physics Galaxy), Nitin Sachan, ABJ Sir (Mohit Tyagi), Rajwant Sir",
    approach: "Visualize Free-Body Diagrams first, derive results from first principles, and verify limiting cases.",
  },
  {
    subject: "Chemistry Mentors",
    mentors: "ALK Sir & NS Sir (Mohit Tyagi), Pankaj Sir, Sakshi Vora, DexterChem",
    approach: "Read NCERT line-by-line for Inorganic, track electron flow in Organic, and practice units in Physical.",
  },
  {
    subject: "Mathematics Mentors",
    mentors: "Mohit Tyagi, Nishant Vora, GB Sir, Sachin Jakhar",
    approach: "Never read math solutions passively—re-derive every step on paper and maintain an error notebook.",
  },
];

export default function StudyCornerPage() {
  const [activeTool, setActiveTool] = useState<StudyTool>("flashcards");

  // Flashcards State (All 87 chapters across 11th & 12th PCM)
  const [fcSubject, setFcSubject] = useState<SubjectSlug>("physics");
  const [fcClass, setFcClass] = useState<"11th" | "12th">("11th");
  const filteredDecks = useMemo(
    () => ALL_FLASHCARD_DECKS[fcSubject].filter((d) => d.class_level === fcClass),
    [fcSubject, fcClass]
  );
  const [selectedChapterSlug, setSelectedChapterSlug] = useState<string>(
    ALL_FLASHCARD_DECKS.physics[0].slug
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (filteredDecks.length > 0 && !filteredDecks.some((d) => d.slug === selectedChapterSlug)) {
      setSelectedChapterSlug(filteredDecks[0].slug);
      setCardIndex(0);
      setFlipped(false);
    }
  }, [filteredDecks, selectedChapterSlug]);

  const activeDeck =
    filteredDecks.find((d) => d.slug === selectedChapterSlug) ?? filteredDecks[0];
  const currentCard = activeDeck?.cards[cardIndex] ?? activeDeck?.cards[0];

  // Short Notes State
  const [notes, setNotes] = useState<ShortNote[]>([]);
  const [noteSubject, setNoteSubject] = useState<"Physics" | "Chemistry" | "Mathematics">("Physics");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setNotes(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const saveNotes = (next: ShortNote[]) => {
    setNotes(next);
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Study Timer State
  const [presetMins, setPresetMins] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSessionsCompleted((c) => c + 1);
          return presetMins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, presetMins]);

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secsDisplay = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-14 pt-1">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Study Corner</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Interactive revision tools, all-chapter flashcards, short notes, exam guides &amp; focus timer
          </p>
        </div>
      </div>

      {/* 6 Floating Feature Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {TOOL_CARDS.map((tool) => {
          const Icon = tool.icon;
          const isSelected = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={
                isSelected
                  ? "text-left rounded-2xl border border-sky-400/60 bg-[#101B33] p-3.5 shadow-lg shadow-sky-500/10 transition space-y-2"
                  : "text-left rounded-2xl border border-slate-800 bg-[#0D1424] p-3.5 hover:border-slate-700 hover:-translate-y-0.5 transition space-y-2"
              }
            >
              <div className="flex items-center justify-between gap-1">
                <div
                  className={
                    isSelected
                      ? "flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-slate-950"
                      : "flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-sky-400 border border-slate-800"
                  }
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-300 border border-slate-800">
                  {tool.badge}
                </span>
              </div>
              <div>
                <p className="font-display text-xs sm:text-sm font-bold text-white">{tool.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
                  {tool.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 1. FLASHCARDS (ALL 87 CHAPTERS ACROSS 11TH & 12TH PCM) */}
      {activeTool === "flashcards" && activeDeck && currentCard && (
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Subject Switcher */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(["physics", "chemistry", "mathematics"] as SubjectSlug[]).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setFcSubject(sub);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={
                    fcSubject === sub
                      ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 capitalize"
                      : "rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-slate-300 capitalize hover:text-white"
                  }
                >
                  {sub} ({ALL_FLASHCARD_DECKS[sub].length})
                </button>
              ))}
            </div>

            {/* Class 11th / 12th Switcher */}
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-1">
              {(["11th", "12th"] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => {
                    setFcClass(cls);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={
                    fcClass === cls
                      ? "rounded-lg bg-indigo-500 px-3 py-1 text-xs font-semibold text-white"
                      : "rounded-lg px-3 py-1 text-xs text-slate-400 hover:text-white"
                  }
                >
                  Class {cls}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Chapter List */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 max-h-[380px] overflow-y-auto space-y-1">
              <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Class {fcClass} {fcSubject} ({filteredDecks.length} Chapters)
              </p>
              {filteredDecks.map((deck, idx) => (
                <button
                  key={deck.slug}
                  type="button"
                  onClick={() => {
                    setSelectedChapterSlug(deck.slug);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={
                    deck.slug === activeDeck.slug
                      ? "w-full text-left rounded-lg bg-sky-500/15 border border-sky-400/40 px-3 py-2 text-xs font-semibold text-white flex items-center justify-between gap-2"
                      : "w-full text-left rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-slate-900 flex items-center justify-between gap-2"
                  }
                >
                  <span className="truncate">
                    {idx + 1}. {deck.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-slate-400">
                    {deck.weightage_pct}%
                  </span>
                </button>
              ))}
            </div>

            {/* Interactive Flip Card */}
            <div className="lg:col-span-2 flex flex-col justify-between space-y-4">
              <div
                onClick={() => setFlipped((f) => !f)}
                className="cursor-pointer min-h-[280px] rounded-2xl border border-sky-400/30 bg-gradient-to-br from-[#101A30] to-[#0A101E] p-6 flex flex-col justify-between shadow-xl hover:border-sky-400/60 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-0.5 text-[11px] font-semibold text-sky-300">
                    {currentCard.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <RotateCw className="h-3 w-3" /> Tap card to flip
                  </span>
                </div>

                {!flipped ? (
                  <div className="my-auto py-6 text-center space-y-2">
                    <p className="text-xs font-mono text-indigo-300">
                      Class {activeDeck.class_level} · Weightage {activeDeck.weightage_pct}%
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {currentCard.front}
                    </h2>
                    <p className="text-xs text-slate-400 pt-2">
                      Click anywhere on this card to reveal formulas &amp; key points
                    </p>
                  </div>
                ) : (
                  <div className="my-auto py-3 space-y-2.5">
                    <p className="text-xs font-semibold text-sky-300">{currentCard.front}</p>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-100 list-disc pl-5">
                      {currentCard.back.map((line, i) => (
                        <li key={i} className="leading-relaxed">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-3">
                  <span>
                    Card {cardIndex + 1} of {activeDeck.cards.length}
                  </span>
                  <Link
                    href={`/pyq/jee-main/${fcSubject}/${activeDeck.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-semibold text-sky-400 hover:underline"
                  >
                    Practice Chapter PYQs →
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i === 0 ? activeDeck.cards.length - 1 : i - 1));
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous Card
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="rounded-xl bg-sky-500/15 border border-sky-400/30 px-4 py-2 text-xs font-semibold text-sky-300"
                >
                  {flipped ? "Show Prompt" : "Reveal Revision Notes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % activeDeck.cards.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
                >
                  Next Card <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. SHORT NOTES */}
      {activeTool === "notes" && (
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 sm:p-6 space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!noteTitle.trim() || !noteBody.trim()) return;
              saveNotes([
                {
                  id: "sn_" + Date.now(),
                  subject: noteSubject,
                  title: noteTitle.trim(),
                  body: noteBody.trim(),
                },
                ...notes,
              ]);
              setNoteTitle("");
              setNoteBody("");
            }}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
                <Sparkles className="h-4 w-4 text-sky-400" /> Add Short Note / Mistake Card
              </h2>
              <div className="flex gap-1.5">
                {(["Physics", "Chemistry", "Mathematics"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNoteSubject(s)}
                    className={
                      noteSubject === s
                        ? "rounded-lg bg-sky-500 px-3 py-1 text-xs font-semibold text-slate-950"
                        : "rounded-lg border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-slate-300"
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Topic or formula title..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
            />
            <textarea
              rows={3}
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              placeholder="Write crisp shortcut, sign convention, or mistake to avoid..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              <Plus className="h-4 w-4" /> Save Note
            </button>
          </form>

          {notes.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-800 py-8 text-center text-xs text-slate-400">
              No personal short notes yet. Create your first revision card above!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-sky-300">
                      {n.subject}
                    </span>
                    <button
                      type="button"
                      onClick={() => saveNotes(notes.filter((item) => item.id !== n.id))}
                      className="text-slate-500 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">{n.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 3. KNOW THE EXAM */}
      {activeTool === "exam-guide" && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAM_GUIDES.map((ex) => (
            <div
              key={ex.name}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-2.5"
            >
              <h2 className="font-display text-base font-bold text-white">{ex.name}</h2>
              <p className="text-xs font-mono text-sky-400">{ex.pattern}</p>
              <p className="text-xs font-semibold text-emerald-300">Marking: {ex.marking}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{ex.tip}</p>
            </div>
          ))}
        </section>
      )}

      {/* 4. BEST BOOKS */}
      {activeTool === "books" && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BEST_BOOKS.map((b) => (
            <div
              key={b.subject}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3"
            >
              <h2 className="font-display text-base font-bold text-sky-300">{b.subject}</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 list-disc pl-5">
                {b.items.map((book) => (
                  <li key={book} className="leading-relaxed">
                    {book}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* 5. BEST FACULTY */}
      {activeTool === "faculty" && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BEST_FACULTY.map((f) => (
            <div
              key={f.subject}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-2.5"
            >
              <h2 className="font-display text-base font-bold text-indigo-300">{f.subject}</h2>
              <p className="text-xs font-semibold text-white">{f.mentors}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-400">{f.approach}</p>
            </div>
          ))}
        </section>
      )}

      {/* 6. STUDY TIMER */}
      {activeTool === "timer" && (
        <section className="mx-auto max-w-lg rounded-2xl border border-slate-800 bg-[#0D1424] p-6 text-center space-y-5">
          <div className="flex justify-center gap-2">
            {[
              { label: "25m Sprint", mins: 25 },
              { label: "50m Deep Focus", mins: 50 },
              { label: "180m Exam Block", mins: 180 },
            ].map((p) => (
              <button
                key={p.mins}
                type="button"
                onClick={() => {
                  setRunning(false);
                  setPresetMins(p.mins);
                  setSecondsLeft(p.mins * 60);
                }}
                className={
                  presetMins === p.mins
                    ? "rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                    : "rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-slate-300"
                }
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="py-4">
            <p className="font-mono text-5xl sm:text-6xl font-bold tracking-wider text-white">
              {minsDisplay}:{secsDisplay}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Sessions completed today: <strong className="text-sky-400">{sessionsCompleted}</strong>
            </p>
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pause" : "Start Focus"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(presetMins * 60);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
