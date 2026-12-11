// ===== [SECTION: PYQ / ExamSelector] =====
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import type { Exam } from "@/types/database.types";

export interface ExamWithCount extends Exam {
  questionCount: number;
}

interface ExamSelectorProps {
  exams: ExamWithCount[];
}

interface ExamMetaInfo {
  body: string;
  mode: string;
  duration: string;
  marking: string;
  subjects: string;
  colleges: string;
  accent: string;
  iconKey: "atom" | "award" | "cpu" | "flask" | "compass" | "grad";
}

const EXAM_INFO_MAP: Record<string, ExamMetaInfo> = {
  "jee-main": {
    body: "National Testing Agency (NTA)",
    mode: "Computer-Based Test (CBT)",
    duration: "3 Hours (75 Questions · 300 Marks)",
    marking: "+4 for correct, -1 for incorrect",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "NITs, IIITs, GFTIs & JEE Advanced qualifier",
    accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    iconKey: "atom",
  },
  "jee-advanced": {
    body: "Rotating IITs (JAB)",
    mode: "Computer-Based Test (Paper 1 & Paper 2)",
    duration: "6 Hours Total (3 Hrs each paper)",
    marking: "Varies by section (Single, Multi-correct, Numerical, Matrix)",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "All 23 IITs, IISc & IIST",
    accent: "text-indigo-300 bg-indigo-500/15 border-indigo-400/35",
    iconKey: "award",
  },
  bitsat: {
    body: "BITS Pilani",
    mode: "Online CBT (No fixed time per section)",
    duration: "3 Hours (130 Questions · 390 Marks + 12 Bonus)",
    marking: "+3 for correct, -1 for incorrect",
    subjects: "Physics, Chemistry, Mathematics, English & Logical Reasoning",
    colleges: "BITS Pilani, Goa & Hyderabad campuses",
    accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    iconKey: "cpu",
  },
  viteee: {
    body: "Vellore Institute of Technology (VIT)",
    mode: "Online CBT",
    duration: "2 Hours 30 Mins (125 Questions)",
    marking: "+1 for correct, No negative marking",
    subjects: "Maths/Bio, Physics, Chemistry, Aptitude & English",
    colleges: "VIT Vellore, Chennai, AP & Bhopal",
    accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    iconKey: "compass",
  },
  "mht-cet": {
    body: "State Common Entrance Test Cell, Maharashtra",
    mode: "Online CBT",
    duration: "3 Hours (90m Phy+Chem, 90m Maths)",
    marking: "+1 (Phy/Chem), +2 (Maths) · No negative marking",
    subjects: "Physics, Chemistry, Mathematics (80% Class 12, 20% Class 11)",
    colleges: "COEP, VJTI, SPIT, PICT & Maharashtra Govt/Private Colleges",
    accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
    iconKey: "flask",
  },
  "tg-eapcet": {
    body: "JNTUH on behalf of TGCHE",
    mode: "Online CBT",
    duration: "3 Hours (160 Questions · 160 Marks)",
    marking: "+1 for correct, No negative marking",
    subjects: "Mathematics (80), Physics (40), Chemistry (40)",
    colleges: "JNTU, OU, CBIT, VNR VJIET & Telangana Engineering Colleges",
    accent: "text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/35",
    iconKey: "grad",
  },
};

function getExamMeta(exam: Exam): ExamMetaInfo {
  const key = exam.slug.toLowerCase();
  if (EXAM_INFO_MAP[key]) return EXAM_INFO_MAP[key];
  if (key.includes("main")) return EXAM_INFO_MAP["jee-main"];
  if (key.includes("adv")) return EXAM_INFO_MAP["jee-advanced"];
  if (key.includes("bits")) return EXAM_INFO_MAP["bitsat"];
  if (key.includes("vit")) return EXAM_INFO_MAP["viteee"];
  if (key.includes("mht")) return EXAM_INFO_MAP["mht-cet"];
  if (key.includes("eapcet") || key.includes("eamcet")) return EXAM_INFO_MAP["tg-eapcet"];

  return {
    body: "Official Entrance Examination Authority",
    mode: "Computer-Based Test (CBT)",
    duration: "3 Hours",
    marking: "Standard Entrance Pattern",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Top Engineering & Science Institutes",
    accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    iconKey: "grad",
  };
}

function ExamIcon({ iconKey, className }: { iconKey: ExamMetaInfo["iconKey"]; className?: string }) {
  switch (iconKey) {
    case "atom":
      return <Atom className={className} />;
    case "award":
      return <Award className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "flask":
      return <FlaskConical className={className} />;
    case "compass":
      return <Compass className={className} />;
    default:
      return <GraduationCap className={className} />;
  }
}

export function ExamSelector({ exams }: ExamSelectorProps) {
  const [infoExam, setInfoExam] = useState<ExamWithCount | null>(null);
  const activeMeta = infoExam ? getExamMeta(infoExam) : null;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10 pt-1">
      {/* Minimal Header */}
      <div className="space-y-2.5 border-b border-slate-800/90 pb-5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-300 mb-2">
              <Sparkles className="h-3 w-3" /> Solve. Analyze. Conquer.
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              PYQ Arena
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Select your exam to explore subjects, chapter trends, and distraction-free PYQ practice.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs text-slate-300">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            {exams.length} Active Exams
          </span>
        </div>
      </div>

      {/* Clean Exam Grid (No Sliders) */}
      {exams.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-8 text-center">
          <p className="text-sm text-slate-300">
            No active exams configured in the database yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {exams.map((exam) => {
            const meta = getExamMeta(exam);
            return (
              <div
                key={exam.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#10182C] to-[#0B101D] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/45 hover:shadow-[0_0_24px_-8px_rgba(56,189,248,0.28)]"
              >
                {/* Top Icon + Info Trigger */}
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${meta.accent}`}
                      >
                        <ExamIcon iconKey={meta.iconKey} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate font-display text-base sm:text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                          {exam.name}
                        </h2>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <Calendar className="h-3 w-3 text-slate-500" /> Since {exam.started_year}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInfoExam(exam)}
                      title={`View ${exam.name} exam details`}
                      aria-label={`View ${exam.name} exam details`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/90 text-slate-400 hover:border-sky-400/50 hover:text-sky-300 transition"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {exam.description ??
                      `Chapter-wise and shift-wise ${exam.name} archive with solutions.`}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <span className="rounded-lg border border-slate-800 bg-slate-950/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300">
                    {exam.questionCount.toLocaleString("en-IN")} PYQs
                  </span>

                  <Link
                    href={`/pyq/${exam.slug}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 active:scale-95 transition"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Enter Arena
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Exam Information Modal */}
      {infoExam && activeMeta && (
        <div
          onClick={() => setInfoExam(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-700/80 bg-[#0B1120] p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${activeMeta.accent}`}
                >
                  <ExamIcon iconKey={activeMeta.iconKey} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {infoExam.name}
                  </h3>
                  <p className="text-xs text-slate-400">{activeMeta.body}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoExam(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3 text-sky-400" /> Duration &amp; Format
                </p>
                <p className="mt-1 font-medium text-slate-100">{activeMeta.duration}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Exam Mode
                </p>
                <p className="mt-1 font-medium text-slate-100">{activeMeta.mode}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 sm:col-span-2">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Marking Scheme
                </p>
                <p className="mt-1 font-medium text-slate-100">{activeMeta.marking}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 sm:col-span-2">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Subjects Covered
                </p>
                <p className="mt-1 font-medium text-slate-100">{activeMeta.subjects}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 sm:col-span-2">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Participating Institutes
                </p>
                <p className="mt-1 font-medium text-slate-100">{activeMeta.colleges}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setInfoExam(null)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition"
              >
                Close
              </button>
              <Link
                href={`/pyq/${infoExam.slug}`}
                onClick={() => setInfoExam(null)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
              >
                Open {infoExam.short_name} Arena <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====