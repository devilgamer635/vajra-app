// ===== [SECTION: UI / GlobalSearch] =====
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, BookOpen, Sparkles } from "lucide-react";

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

interface GlobalSearchProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearch({ open, onClose }: GlobalSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    chapters: SearchChapterItem[];
    topics: SearchTopicItem[];
  }>({
    chapters: [],
    topics: [],
  });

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
      setResults({ chapters: [], topics: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        }
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query, open]);

  const handleNavigate = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl vajra-glass vajra-prism-border"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 text-vajra-cyan shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapters or topics (e.g. Kinematics, Gauss, Integration)..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3 space-y-3">
              {loading && (
                <p className="py-6 text-center text-xs text-vajra-cyan animate-pulse">
                  Scanning index...
                </p>
              )}

              {!loading &&
                query.trim().length >= 2 &&
                results.chapters.length === 0 &&
                results.topics.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">
                    No chapters or topics matched &ldquo;{query}&rdquo;.
                  </p>
                )}

              {results.chapters.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-vajra-cyan">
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
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-white/10 transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <BookOpen className="h-4 w-4 text-vajra-violet shrink-0" />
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
                  <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-vajra-pink">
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
                            handleNavigate(
                              `/pyq/${examSlug}/${subSlug}/${chap?.slug}?topic=${tp.id}`
                            )
                          }
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-white/10 transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <Sparkles className="h-4 w-4 text-vajra-pink shrink-0" />
                            <span className="text-sm font-medium text-white">{tp.name}</span>
                          </span>
                          <span className="text-xs text-slate-400">{chap?.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {query.trim().length < 2 && (
                <p className="py-5 text-center text-xs text-slate-400">
                  Type at least 2 characters to jump directly to any chapter or topic.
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
