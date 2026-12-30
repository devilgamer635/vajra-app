"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

const SUBJECTS = ["Physics", "Chemistry", "Mathematics"] as const;
const CLASSES = [11, 12] as const;

export default function NcertGoThroughPage() {
  const [subject, setSubject] = useState<(typeof SUBJECTS)[number]>("Physics");
  const [classLevel, setClassLevel] = useState<(typeof CLASSES)[number]>(11);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Hub
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-cyan-400" /> NCERT Go-Through
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Select subject and class to review NCERT chapters.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {SUBJECTS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSubject(s)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              subject === s
                ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                : "border-white/10 bg-[#0b1324] text-slate-300 hover:border-white/25"
            }`}
          >
            {s}
          </button>
        ))}
        {CLASSES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setClassLevel(c)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              classLevel === c
                ? "border-indigo-400 bg-indigo-500/15 text-indigo-200"
                : "border-white/10 bg-[#0b1324] text-slate-300 hover:border-white/25"
            }`}
          >
            Class {c}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0b1324] p-6 text-sm text-slate-300">
        Viewing <strong className="text-white">{subject}</strong> ? <strong className="text-white">Class {classLevel}</strong> NCERT Go-Through.
      </div>
    </div>
  );
}
