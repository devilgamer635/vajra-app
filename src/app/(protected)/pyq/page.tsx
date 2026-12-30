"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface LiveExamCard {
  slug: string;
  name: string;
  years: string;
  level: string;
  description: string;
  accent: string;
}

interface UpcomingExam {
  name: string;
  region: string;
  category: string;
}

const AVAILABLE_EXAMS: LiveExamCard[] = [
  {
    slug: "jee-main",
    name: "JEE Main",
    years: "2002 ? 2026 Archive",
    level: "National ? NTA",
    description: "Shift-wise & chapter-wise Physics, Chemistry, and Mathematics PYQs with KaTeX, solutions, and difficulty filters.",
    accent: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
  },
  {
    slug: "jee-advanced",
    name: "JEE Advanced",
    years: "IIT Archive",
    level: "National ? IITs",
    description: "Multi-correct, integer, matrix-match, and paragraph IIT-JEE problems organized by subject and chapter.",
    accent: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300",
  },
];

const UPCOMING_EXAMS: UpcomingExam[] = [
  { name: "BITSAT", region: "National ? BITS Pilani", category: "Deemed Univ" },
  { name: "VITEEE", region: "National ? VIT", category: "Deemed Univ" },
  { name: "MHT CET", region: "Maharashtra", category: "State CET" },
  { name: "TG EAPCET", region: "Telangana", category: "State CET" },
  { name: "AP EAPCET", region: "Andhra Pradesh", category: "State CET" },
  { name: "WBJEE", region: "West Bengal", category: "State CET" },
  { name: "KCET", region: "Karnataka", category: "State CET" },
  { name: "COMEDK UGET", region: "Karnataka Private", category: "Consortium" },
  { name: "MET (Manipal)", region: "National ? MAHE", category: "Deemed Univ" },
  { name: "SRMJEEE", region: "National ? SRMIST", category: "Deemed Univ" },
  { name: "KIITEE", region: "National ? KIIT", category: "Deemed Univ" },
  { name: "GUJCET", region: "Gujarat", category: "State CET" },
  { name: "KEAM", region: "Kerala", category: "State CET" },
  { name: "OJEE", region: "Odisha", category: "State CET" },
  { name: "CUSAT CAT", region: "Kerala ? CUSAT", category: "University" },
  { name: "IIITH UGEE", region: "National ? IIIT Hyderabad", category: "Research & BTech" },
  { name: "AMUEEE", region: "National ? AMU", category: "Central Univ" },
  { name: "AEEE", region: "National ? Amrita", category: "Deemed Univ" },
  { name: "IAT (IISER)", region: "National ? IISERs", category: "Science & Engg" },
  { name: "NEST", region: "National ? NISER / UM-DAE", category: "Science & Engg" },
  { name: "IMU CET", region: "National ? Maritime", category: "Marine Engg" },
  { name: "CG PET", region: "Chhattisgarh", category: "State CET" },
  { name: "BCECE", region: "Bihar", category: "State CET" },
  { name: "JCECE", region: "Jharkhand", category: "State CET" },
  { name: "IPU CET", region: "Delhi ? GGSIPU", category: "University" },
];

export default function PyqArenaPage() {
  const [countsBySlug, setCountsBySlug] = useState<Record<string, number>>({});
  const [loadingCounts, setLoadingCounts] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const supabase = createClient();
        const { data: exams } = await supabase
          .from("exams")
          .select("id, slug")
          .in("slug", ["jee-main", "jee-advanced"]);

        if (!active || !exams) return;

        const entries = await Promise.all(
          exams.map(async (ex) => {
            const { count } = await supabase
              .from("questions")
              .select("id", { count: "exact", head: true })
              .eq("exam_id", ex.id);
            return [ex.slug, count ?? 0] as const;
          })
        );

        if (active) {
          setCountsBySlug(Object.fromEntries(entries));
        }
      } catch {
        // non-fatal; cards still navigate cleanly
      } finally {
        if (active) setLoadingCounts(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> Indian Engineering PYQ Archive
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            PYQ Arena
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Practice authentic previous year questions organized by exam, subject, chapter, and shift.
          </p>
        </div>
      </div>

      {/* Section 1: Exams Available */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Exams Available
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Live question banks ready for instant chapter-wise and shift-wise practice.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" /> {AVAILABLE_EXAMS.length} Live
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {AVAILABLE_EXAMS.map((exam) => {
            const liveCount = countsBySlug[exam.slug];
            return (
              <Link
                key={exam.slug}
                href={`/pyq/${exam.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-5 hover:border-cyan-400/50 hover:bg-[#101a30] transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${exam.accent}`}>
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-slate-700/80 bg-[#070b14] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {exam.years}
                      </span>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {loadingCounts
                          ? "Loading..."
                          : typeof liveCount === "number"
                            ? `${liveCount.toLocaleString("en-IN")} Qs`
                            : "Live"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {exam.level}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-white group-hover:text-cyan-300 transition">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {exam.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 inline-flex items-center text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                  Enter {exam.name} Arena <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 2: Yet to Come */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Yet to Come
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              All major Indian national, state, and university engineering entrance exams queued for ingestion.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
            <Clock className="h-3.5 w-3.5" /> {UPCOMING_EXAMS.length} Exams
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {UPCOMING_EXAMS.map((exam) => (
            <div
              key={exam.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b1324]/70 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-slate-700/80 bg-[#070b14] px-2 py-0.5 text-[10px] font-medium text-slate-400">
                    {exam.category}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300/90">
                    Soon
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-white">{exam.name}</h3>
                <p className="mt-0.5 text-[11px] text-slate-400">{exam.region}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
