// ===== [SECTION: PYQ / ExamSelector] =====
"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Exam } from "@/types/database.types";

export interface ExamWithCount extends Exam {
  questionCount: number;
}

interface ExamSelectorProps {
  exams: ExamWithCount[];
}

export function ExamSelector({ exams }: ExamSelectorProps) {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-vajra-cyan transition mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            PYQ Hub — Select Target Exam
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Choose an engineering entrance exam to explore chapter weightage, shift-wise archives, and KaTeX solutions.
          </p>
        </div>
      </div>

      {exams.length === 0 ? (
        <GlassCard prismBorder={false} shimmer={false} className="p-8 text-center border border-white/10">
          <p className="text-sm text-slate-300">No active exams configured in the database yet.</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {exams.map((exam) => (
            <Link key={exam.id} href={`/pyq/${exam.slug}`} className="block focus-visible:outline-none">
              <GlassCard
                prismBorder={false}
                shimmer={false}
                className="h-full p-5 border border-white/10 hover:border-vajra-cyan/50 transition flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300">
                      <Calendar className="h-3.5 w-3.5" /> Since {exam.started_year}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {exam.questionCount.toLocaleString("en-IN")} PYQs
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">{exam.name}</h2>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {exam.description ?? "Chapter-wise and shift-wise previous year question bank."}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-vajra-cyan">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" /> Explore Archive
                  </span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====