"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Sparkles,
  Search,
  Pin,
  Layers,
  CheckCircle2,
  Copy,
  AlertTriangle,
  BookOpen,
  Tag,
} from "lucide-react";
import { FULL_SYLLABUS, type SubjectSlug } from "@/config/syllabus.config";

type NoteSubject = "Physics" | "Chemistry" | "Mathematics";
type NoteCategory =
  | "Formula Shortcut"
  | "Silly / Calculation Mistake"
  | "Concept Gap"
  | "Exception / Reaction";

interface ShortNote {
  id: string;
  subject: NoteSubject;
  chapterSlug?: string;
  chapterName?: string;
  category?: NoteCategory;
  pinned?: boolean;
  promotedToCard?: boolean;
  createdAt?: string;
  title: string;
  body: string;
}

const NOTES_STORAGE_KEY = "vajra_study_short_notes_v2";
const CUSTOM_FC_STORAGE_KEY = "vajra_fc_custom_v1";

const SUBJECT_TO_SLUG: Record<NoteSubject, SubjectSlug> = {
  Physics: "physics",
  Chemistry: "chemistry",
  Mathematics: "mathematics",
};

function renderLatexText(text: string): React.ReactNode {
  if (!text.includes("$")) return text;
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("$$") && part.endsWith("$$")) {
      try {
        const html = katex.renderToString(part.slice(2, -2), {
          throwOnError: false,
          displayMode: true,
        });
        return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
      } catch {
        return <span key={idx}>{part}</span>;
      }
    }
    if (part.startsWith("$") && part.endsWith("$")) {
      try {
        const html = katex.renderToString(part.slice(1, -1), {
          throwOnError: false,
          displayMode: false,
        });
        return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
      } catch {
        return <span key={idx}>{part}</span>;
      }
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function categoryStyle(cat?: NoteCategory) {
  switch (cat) {
    case "Silly / Calculation Mistake":
      return "border-rose-400/35 bg-rose-500/15 text-rose-300";
    case "Exception / Reaction":
      return "border-amber-400/35 bg-amber-500/15 text-amber-300";
    case "Concept Gap":
      return "border-indigo-400/35 bg-indigo-500/15 text-indigo-300";
    default:
      return "border-sky-400/35 bg-sky-500/15 text-sky-300";
  }
}

export default function DedicatedShortNotesPage() {
  const [notes, setNotes] = useState<ShortNote[]>([]);
  const [noteSubject, setNoteSubject] = useState<NoteSubject>("Physics");
  const [chapterSlug, setChapterSlug] = useState<string>(FULL_SYLLABUS.physics[0].slug);
  const [category, setCategory] = useState<NoteCategory>("Formula Shortcut");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  // Filters & Feedback
  const [filterSubject, setFilterSubject] = useState<NoteSubject | "All">("All");
  const [filterCategory, setFilterCategory] = useState<NoteCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedAll, setCopiedAll] = useState(false);

  const chapterOptions = useMemo(
    () => FULL_SYLLABUS[SUBJECT_TO_SLUG[noteSubject]],
    [noteSubject]
  );

  useEffect(() => {
    if (chapterOptions.length > 0 && !chapterOptions.some((c) => c.slug === chapterSlug)) {
      setChapterSlug(chapterOptions[0].slug);
    }
  }, [chapterOptions, chapterSlug]);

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

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    const selectedChapter = chapterOptions.find((c) => c.slug === chapterSlug);

    const created: ShortNote = {
      id: `note_${Date.now()}`,
      subject: noteSubject,
      chapterSlug: selectedChapter?.slug,
      chapterName: selectedChapter?.name,
      category,
      pinned: false,
      promotedToCard: false,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      title: noteTitle.trim(),
      body: noteBody.trim(),
    };

    saveNotes([created, ...notes]);
    setNoteTitle("");
    setNoteBody("");
  };

  const handleDeleteNote = (id: string) => {
    saveNotes(notes.filter((n) => n.id !== id));
  };

  const handleTogglePin = (id: string) => {
    saveNotes(
      notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  const handlePromoteToFlashcard = (note: ShortNote) => {
    const targetSlug =
      note.chapterSlug || FULL_SYLLABUS[SUBJECT_TO_SLUG[note.subject]][0].slug;
    const tagMap: Record<
      NoteCategory,
      "Core Formulas" | "Key Concepts & Points" | "Exam Trap & Shortcut"
    > = {
      "Formula Shortcut": "Core Formulas",
      "Silly / Calculation Mistake": "Exam Trap & Shortcut",
      "Exception / Reaction": "Exam Trap & Shortcut",
      "Concept Gap": "Key Concepts & Points",
    };

    try {
      const raw = localStorage.getItem(CUSTOM_FC_STORAGE_KEY);
      const existingMap = raw ? JSON.parse(raw) : {};
      const list = Array.isArray(existingMap[targetSlug]) ? existingMap[targetSlug] : [];
      const bullets = note.body
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      list.push({
        id: `${targetSlug}::custom::${Date.now()}`,
        tag: tagMap[note.category ?? "Formula Shortcut"],
        front: note.title,
        back: bullets.length > 0 ? bullets : [note.body],
        isCustom: true,
      });

      existingMap[targetSlug] = list;
      localStorage.setItem(CUSTOM_FC_STORAGE_KEY, JSON.stringify(existingMap));

      saveNotes(
        notes.map((n) => (n.id === note.id ? { ...n, promotedToCard: true } : n))
      );
    } catch {
      // ignore
    }
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes
      .filter((n) => {
        if (filterSubject !== "All" && n.subject !== filterSubject) return false;
        if (filterCategory !== "All" && (n.category ?? "Formula Shortcut") !== filterCategory) {
          return false;
        }
        if (q) {
          const blob = [n.title, n.body, n.chapterName ?? "", n.subject, n.category ?? ""]
            .join(" ")
            .toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [notes, filterSubject, filterCategory, searchQuery]);

  const handleCopyMarkdown = () => {
    if (filteredNotes.length === 0) return;
    const md = filteredNotes
      .map(
        (n) =>
          `### [${n.subject}${n.chapterName ? ` · ${n.chapterName}` : ""}] ${n.title}\n- **Type:** ${n.category ?? "Formula Shortcut"}\n${n.body
            .split("\n")
            .map((line) => `- ${line}`)
            .join("\n")}`
      )
      .join("\n\n");
    navigator.clipboard?.writeText(md);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16 pt-1">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>

          <Link
            href="/study-corner/flashcards"
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/20"
          >
            <Layers className="h-3.5 w-3.5" />
            Open 87-Chapter Flashcards →
          </Link>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-cyan-400" />
              Short Notes &amp; JEE Mistake Log
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Capture mock-test mistakes, $LaTeX$ formulas &amp; inorganic exceptions tagged by chapter—and promote them straight into Flashcards
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>
              Total Saved: <strong className="text-white">{notes.length}</strong>
            </span>
            {filteredNotes.length > 0 && (
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-[11px] font-medium text-slate-300 hover:border-sky-400/40"
              >
                <Copy className="h-3 w-3 text-sky-400" />
                {copiedAll ? "Copied Markdown!" : "Copy All Notes"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Add New Note / Mistake Form */}
      <form
        onSubmit={handleAddNote}
        className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            Log a New Mistake, Formula or Exception
          </h2>
          <span className="text-[11px] text-slate-400">
            Supports inline math like <code className="text-sky-300">$v_e = \sqrt{"{2gR}"}$</code>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Subject</label>
            <select
              value={noteSubject}
              onChange={(e) => setNoteSubject(e.target.value as NoteSubject)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Chapter (87 Syllabus)</label>
            <select
              value={chapterSlug}
              onChange={(e) => setChapterSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
            >
              {chapterOptions.map((ch) => (
                <option key={ch.slug} value={ch.slug}>
                  {ch.name} (Class {ch.class_level})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Entry Type</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as NoteCategory)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="Formula Shortcut">Formula Shortcut</option>
              <option value="Silly / Calculation Mistake">Silly / Calculation Mistake</option>
              <option value="Concept Gap">Concept Gap</option>
              <option value="Exception / Reaction">Exception / Reaction</option>
            </select>
          </div>
        </div>

        <input
          type="text"
          required
          value={noteTitle}
          onChange={(e) => setNoteTitle(e.target.value)}
          placeholder="Title (e.g. Forgot 2m_e c^2 term in positron emission Q-value)"
          className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
        />

        <textarea
          required
          rows={3}
          value={noteBody}
          onChange={(e) => setNoteBody(e.target.value)}
          placeholder="Write key takeaway, step-by-step fix, or formula (one point per line)..."
          className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            <Plus className="h-4 w-4" />
            Save to Mistake Log
          </button>
        </div>
      </form>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved notes, chapters, or formulas..."
            className="w-full rounded-xl border border-slate-800 bg-[#0D1424] pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setFilterSubject(sub)}
              className={
                filterSubject === sub
                  ? "rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                  : "rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs text-slate-300 hover:border-slate-700"
              }
            >
              {sub}
            </button>
          ))}

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as NoteCategory | "All")}
            className="rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
          >
            <option value="All">All Types</option>
            <option value="Formula Shortcut">Formula Shortcut</option>
            <option value="Silly / Calculation Mistake">Silly / Calculation Mistake</option>
            <option value="Concept Gap">Concept Gap</option>
            <option value="Exception / Reaction">Exception / Reaction</option>
          </select>
        </div>
      </div>

      {/* Saved Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-10 text-center space-y-2">
          <BookOpen className="h-8 w-8 text-slate-500 mx-auto" />
          <p className="text-sm font-semibold text-white">No notes or mistakes logged yet</p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            After every mock test or PYQ session, log the exact trap or formula you missed above—then click &ldquo;Send to Flashcards&rdquo; to turn it into an active-recall card.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className={
                note.pinned
                  ? "rounded-2xl border border-amber-400/45 bg-[#0D1424] p-5 flex flex-col justify-between space-y-3 shadow-lg"
                  : "rounded-2xl border border-slate-800 bg-[#0D1424] p-5 flex flex-col justify-between space-y-3 hover:border-slate-700 transition"
              }
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-slate-900 border border-slate-700 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                      {note.subject}
                    </span>
                    <span
                      className={
                        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold " +
                        categoryStyle(note.category)
                      }
                    >
                      <Tag className="h-2.5 w-2.5" />
                      {note.category ?? "Formula Shortcut"}
                    </span>
                    {note.chapterName && (
                      <span className="text-[10px] text-slate-400 truncate max-w-[160px]">
                        · {note.chapterName}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTogglePin(note.id)}
                      title={note.pinned ? "Unpin note" : "Pin to top"}
                      className={
                        note.pinned
                          ? "rounded-lg bg-amber-500/20 p-1.5 text-amber-300"
                          : "rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                      }
                    >
                      <Pin className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(note.id)}
                      title="Delete note"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-base font-bold text-white leading-snug">
                  {renderLatexText(note.title)}
                </h3>

                <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {note.body.split("\n").map((line, i) => (
                    <p key={i}>{renderLatexText(line)}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-500">
                  {note.createdAt ? `Logged ${note.createdAt}` : "Saved locally"}
                </span>

                {note.promotedToCard ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Added to Flashcards
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePromoteToFlashcard(note)}
                    className="inline-flex items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/20 transition"
                  >
                    <Layers className="h-3 w-3" />
                    Send to Flashcards
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
