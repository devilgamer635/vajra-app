// ===== [SECTION: APP / protected / study-corner / page] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Library, Plus, Trash2, CheckCircle2, Sparkles } from "lucide-react";

interface StudyNote {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  title: string;
  body: string;
  updatedAt: string;
}

const DEFAULT_NOTES: StudyNote[] = [
  {
    id: "n_kinematics",
    subject: "Physics",
    title: "Rotational Dynamics Quick Checklist",
    body: "Always check rolling without slipping condition (v = ωR, a = αR) before applying conservation of angular momentum about the instantaneous center of rotation.",
    updatedAt: "Built-in Formula Card",
  },
  {
    id: "n_organic",
    subject: "Chemistry",
    title: "GOC & Reaction Mechanism Priorities",
    body: "Compare carbocation stability (resonance > hyperconjugation > inductive) before checking rearrangement in SN1 / E1 pathways.",
    updatedAt: "Built-in Formula Card",
  },
  {
    id: "n_calculus",
    subject: "Mathematics",
    title: "Definite Integration King Property",
    body: "Use ∫_a^b f(x) dx = ∫_a^b f(a + b - x) dx whenever trigonometric or algebraic denominators remain symmetric under x -> a + b - x.",
    updatedAt: "Built-in Formula Card",
  },
];

const NOTES_KEY = "vajra_study_corner_notes_v1";

export default function StudyCornerPage() {
  const [notes, setNotes] = useState<StudyNote[]>(DEFAULT_NOTES);
  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Mathematics">("Physics");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setNotes(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const next: StudyNote = {
      id: `note_${Date.now()}`,
      subject,
      title: title.trim(),
      body: body.trim(),
      updatedAt: new Date().toLocaleDateString(),
    };
    setNotes((prev) => [next, ...prev]);
    setTitle("");
    setBody("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12 pt-2">
      <div className="border-b border-slate-800 pb-5 space-y-2">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 border border-violet-400/30">
            <Library className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Study Corner</h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Personal JEE formula cards, short revision notes &amp; mistake logs
            </p>
          </div>
        </div>
      </div>

      {/* Add Revision Card */}
      <form
        onSubmit={handleAddNote}
        className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-violet-400" /> Save Quick Formula / Mistake Card
          </h2>
          <div className="flex items-center gap-1.5">
            {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubject(sub)}
                className={
                  subject === sub
                    ? "rounded-lg bg-violet-500 px-2.5 py-1 text-xs font-semibold text-white"
                    : "rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-300"
                }
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Card title (e.g., Lens Maker Sign Convention)"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
        />

        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write key formula, exception, or mistake to avoid..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-400 transition"
        >
          <Plus className="h-4 w-4" /> Save Card
        </button>
      </form>

      {/* Saved Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map((note) => (
          <div
            key={note.id}
            className="rounded-2xl border border-slate-800 bg-[#0D1424]/90 p-5 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-300">
                <CheckCircle2 className="h-3 w-3" /> {note.subject}
              </span>
              <button
                type="button"
                onClick={() => setNotes((prev) => prev.filter((n) => n.id !== note.id))}
                aria-label="Delete note"
                className="text-slate-500 hover:text-red-300 transition"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <h3 className="font-display text-base font-bold text-white">{note.title}</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{note.body}</p>
            <p className="text-[10px] font-mono text-slate-500">{note.updatedAt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
