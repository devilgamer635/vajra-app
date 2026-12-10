// ===== [SECTION: APP / protected / study-corner / notes / page] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Sparkles } from "lucide-react";

interface ShortNote {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  title: string;
  body: string;
}

const NOTES_STORAGE_KEY = "vajra_study_short_notes_v2";

export default function DedicatedShortNotesPage() {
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

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Short Notes &amp; Mistake Log
        </h1>
      </div>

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
        className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-sm font-bold text-white">
            <Sparkles className="h-4 w-4 text-sky-400" /> Create New Note Card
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
          placeholder="Topic, exception, or formula headline..."
          className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
        />
        <textarea
          rows={3}
          value={noteBody}
          onChange={(e) => setNoteBody(e.target.value)}
          placeholder="Write your revision note or mock test takeaway..."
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
        <p className="rounded-2xl border border-dashed border-slate-800 py-10 text-center text-xs text-slate-400">
          No notes saved yet. Add your first formula or mistake reminder above.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {notes.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-2"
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
    </div>
  );
}
// ===== [END SECTION] =====