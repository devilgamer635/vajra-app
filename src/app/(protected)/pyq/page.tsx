"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronRight, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface ExamRow {
  id: string;
  slug: string;
  name: string;
  short_name?: string | null;
  category?: string | null;
  description?: string | null;
}

function PyqHubContent() {
  const searchParams = useSearchParams();
  const [exams, setExams] = useState<ExamRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const sb = createClient();
        const { data } = await sb.from("exams").select("*").order("name", { ascending: true });
        if (active && Array.isArray(data) && data.length > 0) {
          setExams(data as ExamRow[]);
        } else if (active) {
          setExams([
            { id: "1", slug: "jee-main", name: "JEE Main", description: "NTA JEE Main PYQs by subject & chapter" },
            { id: "2", slug: "jee-advanced", name: "JEE Advanced", description: "IIT JEE Advanced archive" },
            { id: "3", slug: "neet-ug", name: "NEET UG", description: "Physics, Chemistry & Biology PYQs" },
            { id: "4", slug: "bitsat", name: "BITSAT", description: "BITSAT previous year practice" },
            { id: "5", slug: "mht-cet", name: "MHT-CET", description: "Maharashtra CET PYQ archive" },
            { id: "6", slug: "tg-eapcet", name: "TG / AP EAPCET", description: "EAPCET PYQ archive" },
          ]);
        }
      } catch {
        // fallback handled
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const selectedExam = searchParams.get("exam") || "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-cyan-400" /> Previous Year Questions (PYQs)
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Select an exam archive to browse subjects, chapters, and past papers.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b1324] p-8 text-center text-sm text-slate-400">
          Loading exam archives...
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((ex) => {
            const activeExam = selectedExam === ex.slug;
            return (
              <Link
                key={ex.slug}
                href={`/pyq/${ex.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition ${
                  activeExam
                    ? "border-cyan-400/60 bg-cyan-500/10"
                    : "border-white/10 bg-[#0b1324] hover:border-cyan-400/40 hover:bg-[#101a30]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                      <Sparkles className="h-3 w-3" /> Exam Archive
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition" />
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                    {ex.name}
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {ex.description || "Browse past year questions by subject and chapter."}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function PyqPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading PYQs...</div>}>
      <PyqHubContent />
    </Suspense>
  );
}
