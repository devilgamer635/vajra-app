// ===== [SECTION: UI / GlobalSearch] =====
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  BookOpen,
  Sparkles,
  Building2,
  Compass,
  Swords,
  FileQuestion,
  Layers,
} from "lucide-react";

interface SearchChapterItem {
  id: string;
  slug: string;
  name: string;
  class_level: string;
  subjects?: { slug: string; name: string; exams?: { slug: string; short_name: string } };
}

interface SearchTopicItem {
  id: string;
  slug: string;
  name: string;
  chapters?: {
    slug: string;
    name: string;
    subjects?: { slug: string; name: string; exams?: { slug: string; short_name: string } };
  };
}

interface SearchPyqItem {
  id: string;
  question_latex: string;
  year: number;
  shift: string | null;
  chapters?: {
    slug: string;
    name: string;
    subjects?: { slug: string; name: string; exams?: { slug: string } };
  };
}

interface SimpleMatchItem {
  id?: string;
  slug?: string;
  name?: string;
  title?: string;
  subtitle?: string;
  category?: string;
  href: string;
}

interface SearchResponse {
  chapters: SearchChapterItem[];
  topics: SearchTopicItem[];
  pyqs: SearchPyqItem[];
  coaching: SimpleMatchItem[];
  mentors: SimpleMatchItem[];
  exams: SimpleMatchItem[];
  tools: SimpleMatchItem[];
}

const EMPTY_RESULTS: SearchResponse = {
  chapters: [],
  topics: [],
  pyqs: [],
  coaching: [],
  mentors: [],
  exams: [],
  tools: [],
};

interface GlobalSearchProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearch({ open, onClose }: GlobalSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResponse>(EMPTY_RESULTS);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || query.trim().length < 2) {
      setResults(EMPTY_RESULTS);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults({
            chapters: data.chapters ?? [],
            topics: data.topics ?? [],
            pyqs: data.pyqs ?? [],
            coaching: data.coaching ?? [],
            mentors: data.mentors ?? [],
            exams: data.exams ?? [],
            tools: data.tools ?? [],
          });
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [query, open]);

  const handleNavigate = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  const totalHits =
    results.chapters.length +
    results.topics.length +
    results.pyqs.length +
    results.coaching.length +
    results.mentors.length +
    results.exams.length +
    results.tools.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 p-4 pt-16 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0A1120] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
              <Search className="h-5 w-5 text-sky-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapters, PYQs, coaching (Allen, PW), mentors (Rohit, Nova), exams, tools..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-3 space-y-4">
              {loading && (
                <p className="py-6 text-center text-xs text-sky-400 animate-pulse">
                  Deep scanning across PYQs, chapters, coaching, mentors &amp; tools...
                </p>
              )}

              {!loading && query.trim().length >= 2 && totalHits === 0 && (
                <p className="py-6 text-center text-sm text-slate-400">
                  No matches found for &ldquo;{query}&rdquo;.
                </p>
              )}

              {results.tools.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    Study Corner &amp; App Tools
                  </p>
                  <div className="space-y-1">
                    {results.tools.map((tool) => (
                      <button
                        key={tool.href}
                        type="button"
                        onClick={() => handleNavigate(tool.href)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                      >
                        <span className="flex items-center gap-2.5">
                          <Layers className="h-4 w-4 text-cyan-400 shrink-0" />
                          <span className="text-sm font-medium text-white">{tool.title}</span>
                        </span>
                        <span className="text-xs text-slate-400">{tool.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.chapters.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-sky-400">
                    Chapters
                  </p>
                  <div className="space-y-1">
                    {results.chapters.map((ch) => {
                      const examSlug = ch.subjects?.exams?.slug ?? "jee-main";
                      const subSlug = ch.subjects?.slug ?? "physics";
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => handleNavigate(`/pyq/${examSlug}/${subSlug}/${ch.slug}`)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <BookOpen className="h-4 w-4 text-sky-400 shrink-0" />
                            <span className="text-sm font-medium text-white">{ch.name}</span>
                          </span>
                          <span className="text-xs text-slate-400">
                            {ch.subjects?.exams?.short_name} · Class {ch.class_level}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.topics.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                    Topics
                  </p>
                  <div className="space-y-1">
                    {results.topics.map((tp) => {
                      const chap = tp.chapters;
                      const examSlug = chap?.subjects?.exams?.slug ?? "jee-main";
                      const subSlug = chap?.subjects?.slug ?? "physics";
                      return (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() =>
                            handleNavigate(`/pyq/${examSlug}/${subSlug}/${chap?.slug}?topic=${tp.id}`)
                          }
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <Sparkles className="h-4 w-4 text-indigo-400 shrink-0" />
                            <span className="text-sm font-medium text-white">{tp.name}</span>
                          </span>
                          <span className="text-xs text-slate-400">{chap?.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.pyqs.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Matching PYQs
                  </p>
                  <div className="space-y-1">
                    {results.pyqs.map((pq) => {
                      const chap = pq.chapters;
                      const examSlug = chap?.subjects?.exams?.slug ?? "jee-main";
                      const subSlug = chap?.subjects?.slug ?? "physics";
                      const preview = (pq.question_latex || "")
                        .replace(/\$+/g, "")
                        .replace(/\\[a-zA-Z]+/g, " ")
                        .replace(/\s+/g, " ")
                        .trim()
                        .slice(0, 95);
                      return (
                        <button
                          key={pq.id}
                          type="button"
                          onClick={() => handleNavigate(`/pyq/${examSlug}/${subSlug}/${chap?.slug || ""}`)}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <FileQuestion className="h-4 w-4 text-emerald-400 shrink-0" />
                            <span className="truncate text-xs text-slate-200">{preview}...</span>
                          </span>
                          <span className="text-[11px] text-slate-400 shrink-0">
                            {chap?.name} ({pq.year})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.coaching.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Coaching Institutes
                  </p>
                  <div className="space-y-1">
                    {results.coaching.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleNavigate(c.href)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                      >
                        <span className="flex items-center gap-2.5">
                          <Building2 className="h-4 w-4 text-amber-400 shrink-0" />
                          <span className="text-sm font-medium text-white">{c.name}</span>
                        </span>
                        <span className="text-xs text-slate-400">{c.subtitle}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.mentors.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-purple-400">
                    Mentors &amp; Educators
                  </p>
                  <div className="space-y-1">
                    {results.mentors.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleNavigate(m.href)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                      >
                        <span className="flex items-center gap-2.5">
                          <Compass className="h-4 w-4 text-purple-400 shrink-0" />
                          <span className="text-sm font-medium text-white">{m.name}</span>
                        </span>
                        <span className="text-xs text-slate-400">{m.subtitle}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.exams.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-rose-400">
                    Entrance Exams &amp; Mocks
                  </p>
                  <div className="space-y-1">
                    {results.exams.map((ex) => (
                      <button
                        key={ex.slug}
                        type="button"
                        onClick={() => handleNavigate(ex.href)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-slate-800/70 transition"
                      >
                        <span className="flex items-center gap-2.5">
                          <Swords className="h-4 w-4 text-rose-400 shrink-0" />
                          <span className="text-sm font-medium text-white">{ex.name}</span>
                        </span>
                        <span className="text-xs text-slate-400">{ex.subtitle}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query.trim().length < 2 && (
                <p className="py-5 text-center text-xs text-slate-400">
                  Type at least 2 characters to search chapters, PYQs, coaching institutes, mentors, exams &amp; Study Corner tools.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====