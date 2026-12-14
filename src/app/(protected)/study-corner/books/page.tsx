"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookCoverArtwork } from "@/components/study/ResourceVisuals";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookMarked,
  Search,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
  Target,
  CheckCircle2,
  BookOpen,
  Layers,
  Filter,
  Bookmark,
} from "lucide-react";
import {
  BOOKS_DATABASE,
  FACULTY_DATABASE,
  type BookCategory,
  type ResourceSubject,
  type TargetLevel,
} from "@/config/studyResources.config";

type ReadingStatus = "to-read" | "solving" | "completed";

const STORAGE_BOOKS_KEY = "vajra_books_progress_v1";

const ALL_CATEGORIES: BookCategory[] = [
  "Theory & Concept Building",
  "JEE Main Level Practice",
  "JEE Advanced Level Problem Solving",
  "Faculty Handwritten Notes & Crush Books",
  "Quick Revision & Formula Handbook",
  "PYQ Compendium",
];

function categoryBadgeStyle(cat: BookCategory) {
  switch (cat) {
    case "Faculty Handwritten Notes & Crush Books":
      return "border-amber-400/40 bg-amber-500/15 text-amber-300";
    case "JEE Advanced Level Problem Solving":
      return "border-purple-400/40 bg-purple-500/15 text-purple-300";
    case "JEE Main Level Practice":
      return "border-sky-400/40 bg-sky-500/15 text-sky-300";
    case "Theory & Concept Building":
      return "border-emerald-400/40 bg-emerald-500/15 text-emerald-300";
    case "Quick Revision & Formula Handbook":
      return "border-cyan-400/40 bg-cyan-500/15 text-cyan-300";
    default:
      return "border-indigo-400/40 bg-indigo-500/15 text-indigo-300";
  }
}

function BestBooksLibraryPageInner() {
  const searchParams = useSearchParams();
  const highlightedBookId = searchParams.get("book");

  const [selectedSubject, setSelectedSubject] = useState<ResourceSubject | "All">("All");
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | "All">("All");
  const [selectedLevel, setSelectedLevel] = useState<TargetLevel | "All">("All");
  const [facultyAuthoredOnly, setFacultyAuthoredOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [readingStatus, setReadingStatus] = useState<Record<string, ReadingStatus>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKS_KEY);
      if (raw) setReadingStatus(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (!highlightedBookId) return;
    const match = BOOKS_DATABASE.find((b) => b.id === highlightedBookId);
    if (match) {
      setSelectedSubject("All");
      setSelectedCategory("All");
      setSelectedLevel("All");
      setFacultyAuthoredOnly(false);
      setTimeout(() => {
        document
          .getElementById(`book-${highlightedBookId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [highlightedBookId]);

  const cycleStatus = (bookId: string) => {
    const current = readingStatus[bookId];
    const nextMap = { ...readingStatus };
    if (!current) nextMap[bookId] = "to-read";
    else if (current === "to-read") nextMap[bookId] = "solving";
    else if (current === "solving") nextMap[bookId] = "completed";
    else delete nextMap[bookId];

    setReadingStatus(nextMap);
    try {
      localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(nextMap));
    } catch {}
  };

  const facultyById = useMemo(() => {
    const map = new Map(FACULTY_DATABASE.map((f) => [f.id, f]));
    return map;
  }, []);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS_DATABASE.filter((book) => {
      if (selectedSubject !== "All" && book.subject !== selectedSubject) return false;
      if (selectedCategory !== "All" && book.category !== selectedCategory) return false;
      if (selectedLevel !== "All" && book.targetLevel !== selectedLevel) return false;
      if (facultyAuthoredOnly && !book.facultyId) return false;
      if (q) {
        const haystack = [
          book.title,
          book.author,
          book.publisher,
          book.category,
          book.bestFor,
          book.detailedExplanation,
          book.mustDoSections,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedSubject, selectedCategory, selectedLevel, facultyAuthoredOnly, searchQuery]);

  const stats = useMemo(() => {
    const vals = Object.values(readingStatus);
    return {
      solving: vals.filter((v) => v === "solving").length,
      completed: vals.filter((v) => v === "completed").length,
      toRead: vals.filter((v) => v === "to-read").length,
    };
  }, [readingStatus]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16 pt-1">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-semibold text-sky-300">
              Solving Now: {stats.solving}
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-300">
              Completed: {stats.completed}
            </span>
            <Link
              href="/study-corner/faculty"
              className="inline-flex items-center gap-1 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 font-semibold text-indigo-300 hover:bg-indigo-500/25"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Explore Educator Profiles →
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <BookMarked className="h-7 w-7 text-amber-400" />
              Complete JEE Books &amp; Faculty Notes Library
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Categorized across Theory, JEE Main, JEE Advanced, Faculty Handwritten Crush Books &amp; PYQs—with direct links to each author&apos;s faculty profile.
            </p>
          </div>

          <div className="text-xs text-slate-400 font-mono">
            Showing <strong className="text-white">{filteredBooks.length}</strong> of{" "}
            {BOOKS_DATABASE.length} Books
          </div>
        </div>
      </div>

      {/* Filter & Search Console */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search book, author (Saleem Sir, HCV, Black Book, Irodov)..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
            />
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-2">
            {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={
                  selectedSubject === sub
                    ? "rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950"
                    : "rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-700"
                }
              >
                {sub}
              </button>
            ))}

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as TargetLevel | "All")}
              className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
            >
              <option value="All">All Difficulty Levels</option>
              <option value="Foundation & Mains">Foundation &amp; Mains</option>
              <option value="JEE Main + Advanced">JEE Main + Advanced</option>
              <option value="Advanced & Olympiad">Advanced &amp; Olympiad</option>
            </select>

            <button
              type="button"
              onClick={() => setFacultyAuthoredOnly((v) => !v)}
              className={
                facultyAuthoredOnly
                  ? "inline-flex items-center gap-1 rounded-xl border border-amber-400/45 bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-300"
                  : "inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-300 hover:border-slate-700"
              }
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Faculty-Authored Only
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 mr-1">
            <Filter className="h-3 w-3" /> Category:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={
              selectedCategory === "All"
                ? "rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-white"
                : "rounded-lg px-2.5 py-1 text-[11px] text-slate-400 hover:text-white"
            }
          >
            All Categories
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "rounded-lg bg-sky-500/20 border border-sky-400/40 px-2.5 py-1 text-[11px] font-semibold text-sky-300"
                  : "rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-400 hover:text-white"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-10 text-center space-y-2">
          <BookOpen className="h-8 w-8 text-slate-500 mx-auto" />
          <p className="text-sm font-semibold text-white">No books match those filters</p>
          <p className="text-xs text-slate-400">
            Try clearing your search or switching Category / Level filters back to &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredBooks.map((book) => {
            const linkedFaculty = book.facultyId ? facultyById.get(book.facultyId) : undefined;
            const status = readingStatus[book.id];
            const isHighlighted = highlightedBookId === book.id;

            return (
              <div
                key={book.id}
                id={`book-${book.id}`}
                className={
                  isHighlighted
                    ? "rounded-2xl border-2 border-amber-400 bg-[#10192E] p-5 flex flex-col justify-between space-y-4 shadow-2xl shadow-amber-500/10"
                    : "rounded-2xl border border-slate-800 bg-[#0D1424] p-5 flex flex-col justify-between space-y-4 hover:border-sky-400/40 transition shadow-xl"
                }
              >
                <div className="space-y-3.5"><div className="flex items-center gap-3.5"><BookCoverArtwork title={book.title} author={book.author} subject={book.subject} /><div className="min-w-0 flex-1"><p className="font-display text-sm font-bold text-white line-clamp-2">{book.title}</p><p className="text-[11px] text-slate-400 truncate mt-0.5">{book.author}</p></div></div>
                  {/* Top Badges & Reading Tracker Button */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                        {book.subject}
                        {book.subBranch && book.subBranch !== "All" ? ` · ${book.subBranch}` : ""}
                      </span>
                      <span
                        className={
                          "rounded-md border px-2 py-0.5 text-[10px] font-semibold " +
                          categoryBadgeStyle(book.category)
                        }
                      >
                        {book.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] text-slate-300">
                        <Target className="h-2.5 w-2.5 text-indigo-400" />
                        {book.targetLevel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => cycleStatus(book.id)}
                      title="Click to cycle reading status"
                      className={
                        status === "completed"
                          ? "shrink-0 inline-flex items-center gap-1 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300"
                          : status === "solving"
                          ? "shrink-0 inline-flex items-center gap-1 rounded-xl border border-sky-400/45 bg-sky-500/15 px-2.5 py-1 text-[10px] font-semibold text-sky-300"
                          : status === "to-read"
                          ? "shrink-0 inline-flex items-center gap-1 rounded-xl border border-amber-400/45 bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold text-amber-300"
                          : "shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-2.5 py-1 text-[10px] text-slate-400 hover:text-white"
                      }
                    >
                      {status === "completed" ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" /> Completed
                        </>
                      ) : status === "solving" ? (
                        <>
                          <Layers className="h-3 w-3" /> Solving Now
                        </>
                      ) : status === "to-read" ? (
                        <>
                          <Bookmark className="h-3 w-3" /> In Reading List
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3 w-3" /> Track Book
                        </>
                      )}
                    </button>
                  </div>

                  {/* Book Title & Author */}
                  <div>
                    <h2 className="font-display text-lg font-bold text-white leading-snug">
                      {book.title}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      By <strong className="text-slate-200">{book.author}</strong> ·{" "}
                      <span>{book.publisher}</span>
                    </p>
                  </div>

                  {/* Linked Faculty Profile Banner (if authored by a faculty member) */}
                  {linkedFaculty && (
                    <Link
                      href={`/study-corner/faculty?id=${linkedFaculty.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-3.5 py-2 text-xs hover:bg-indigo-500/20 transition group"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <GraduationCap className="h-4 w-4 text-indigo-300 shrink-0" />
                        <span className="truncate text-indigo-200">
                          Authored by <strong>{linkedFaculty.name}</strong> ({linkedFaculty.platforms[0]})
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-0.5 font-semibold text-sky-300 group-hover:underline">
                        View Faculty Tab <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  )}

                  {/* Detailed Breakdown */}
                  <div className="space-y-2 text-xs border-t border-slate-800/80 pt-3">
                    <p className="text-slate-300 leading-relaxed">
                      <strong className="text-white">What It&apos;s Made For: </strong>
                      {book.detailedExplanation}
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      <strong className="text-sky-300">How to Use Effectively: </strong>
                      {book.howToUse}
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      <strong className="text-amber-300">Must-Do Sections: </strong>
                      {book.mustDoSections}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-800/80 pt-2.5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="truncate">
                    Best For: <strong className="text-slate-200">{book.bestFor}</strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function PageWrapper() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-400">Loading...</div>}>
      <BestBooksLibraryPageInner />
    </Suspense>
  );
}
