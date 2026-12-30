"use client";
import { loadFollowedTeachers, toggleFollowTeacher } from "@/lib/plan-conquer/client";



import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { EducatorPortraitBadge } from "@/components/study/ResourceVisuals";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  GraduationCap,
  Award,
  MonitorPlay,
  BookOpen,
  Search,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Bookmark,
  Scale,
  X,
  ShieldAlert,
  Languages,
  Clock,
  Target,
  Lightbulb,
  BookMarked,
  ArrowUpRight,
} from "lucide-react";
import {
  BOOKS_DATABASE,
  FACULTY_DATABASE,
  type FacultyResource,
  type LanguageMedium,
  type ResourceSubject,
  type TargetLevel,
} from "@/config/studyResources.config";

const STORAGE_TRIO_KEY = "vajra_faculty_trio_v1";

function OnlineFacultyPageInner() {
  const searchParams = useSearchParams();
  const highlightedFacultyId = searchParams.get("id");

  const [selectedSubject, setSelectedSubject] = useState<ResourceSubject | "All">("All");
  const [chemSubBranch, setChemSubBranch] = useState<string>("All");
  const [levelFilter, setLevelFilter] = useState<TargetLevel | "All">("All");
  const [languageFilter, setLanguageFilter] = useState<LanguageMedium | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Personal PCM Mentor Trio & Compare Drawer
  const [savedTrio, setSavedTrio] = useState<Partial<Record<ResourceSubject, string>>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TRIO_KEY);
      if (raw) setSavedTrio(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (!highlightedFacultyId) return;
    const match = FACULTY_DATABASE.find((f) => f.id === highlightedFacultyId);
    if (match) {
      setSelectedSubject("All");
      setChemSubBranch("All");
      setLevelFilter("All");
      setLanguageFilter("All");
      setTimeout(() => {
        document
          .getElementById(`faculty-${highlightedFacultyId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [highlightedFacultyId]);

  const booksById = useMemo(
    () => new Map(BOOKS_DATABASE.map((b) => [b.id, b])),
    []
  );

  const toggleSaveToTrio = (faculty: FacultyResource) => {
    const next = { ...savedTrio };
    if (next[faculty.subject] === faculty.id) {
      delete next[faculty.subject];
    } else {
      next[faculty.subject] = faculty.id;
    }
    setSavedTrio(next);
    try {
      localStorage.setItem(STORAGE_TRIO_KEY, JSON.stringify(next));
    } catch {}
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const filteredFaculty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACULTY_DATABASE.filter((f) => {
      if (selectedSubject !== "All" && f.subject !== selectedSubject) return false;
      if (
        selectedSubject === "Chemistry" &&
        chemSubBranch !== "All" &&
        f.subBranch !== chemSubBranch &&
        f.subBranch !== "All Chemistry"
      ) {
        return false;
      }
      if (levelFilter !== "All" && f.targetLevel !== levelFilter) return false;
      if (languageFilter !== "All" && f.language !== languageFilter) return false;
      if (q) {
        const haystack = [
          f.name,
          f.qualification,
          f.platforms.join(" "),
          f.specialization,
          f.teachingStyle,
          f.signatureSeries,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedSubject, chemSubBranch, levelFilter, languageFilter, searchQuery]);

  const compareList = useMemo(
    () => FACULTY_DATABASE.filter((f) => compareIds.includes(f.id)),
    [compareIds]
  );

  const trioProfiles = useMemo(() => {
    return (["Physics", "Chemistry", "Mathematics"] as ResourceSubject[]).map((sub) => ({
      subject: sub,
      faculty: FACULTY_DATABASE.find((f) => f.id === savedTrio[sub]),
    }));
  }, [savedTrio]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16 pt-1">
      {/* Top Navigation & Header */}
      <div className="border-b border-slate-800 pb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/study-corner/books"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
            >
              <BookMarked className="h-3.5 w-3.5" />
              Browse Best Books Library →
            </Link>

            {compareIds.length > 0 && (
              <>
              <button
                type="button"
                onClick={() => setShowCompareModal(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500 px-3.5 py-1 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 transition"
              >
                <Scale className="h-3.5 w-3.5" />
                Compare Selected ({compareIds.length}/3)
              </button>
              
            </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <GraduationCap className="h-7 w-7 text-indigo-400" />
              India&apos;s Top Online JEE Educators &amp; Authors
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Explore qualifications, teaching styles, target exam levels, authored books, achievements, and direct demo lecture links across Physics, Chemistry &amp; Mathematics.
            </p>
          </div>

          <div className="text-xs text-slate-400 font-mono">
            Showing <strong className="text-white">{filteredFaculty.length}</strong> of{" "}
            {FACULTY_DATABASE.length} Educators
          </div>
        </div>

        {/* Top Educational Disclaimer Banner */}
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 flex items-start gap-3">
          <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Educational Guidance Disclaimer:</strong> This directory is compiled strictly for informational and educational purposes to help students discover online resources. Every educator listed here has a unique pedagogy and proven impact—there is no ranking, sponsorship, or intention to demean or harm any individual or institution. Always watch a full demo lecture to see whose teaching style matches your learning pace.
          </p>
        </div>
      </div>
      

      {/* My Personal PCM Mentor Trio Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-sky-400" />
            <h2 className="font-display text-sm font-bold text-white">
              My Personal PCM Mentor Trio
            </h2>
            <span className="text-[11px] text-slate-400">
              (Pin 1 Physics + 1 Chemistry + 1 Maths mentor for your study plan)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {trioProfiles.map(({ subject, faculty }) => (
            <div
              key={subject}
              className="rounded-xl border border-slate-800/90 bg-black/70 px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {subject}
                </p>
                {faculty ? (
                  <p className="text-xs font-semibold text-white truncate">{faculty.name}</p>
                ) : (
                  <p className="text-xs text-slate-500 italic">Not pinned yet</p>
                )}
              </div>
              {faculty ? (
                <a
                  href={faculty.demoVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-sky-500/15 border border-sky-400/30 px-2.5 py-1 text-[10px] font-semibold text-sky-300 hover:bg-sky-500/25"
                >
                  Watch Demo ↗
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedSubject(subject)}
                  className="shrink-0 rounded-lg border border-slate-800 px-2.5 py-1 text-[10px] text-slate-400 hover:text-white"
                >
                  Browse
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Multi-Facet Search & Filter Controls */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by teacher, IIT/NIT, platform (PW, Competishun, Vora)..."
              className="w-full rounded-xl border border-slate-800 bg-black pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
            />
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-2">
            {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSelectedSubject(sub);
                  setChemSubBranch("All");
                }}
                className={
                  selectedSubject === sub
                    ? "rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950"
                    : "rounded-xl border border-slate-800 bg-black px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-700"
                }
              >
                {sub}
              </button>
            ))}

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as TargetLevel | "All")}
              className="rounded-xl border border-slate-800 bg-black px-3 py-2 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
            >
              <option value="All">All Target Levels</option>
              <option value="Foundation & Mains">Foundation &amp; Mains</option>
              <option value="JEE Main + Advanced">JEE Main + Advanced</option>
              <option value="Advanced & Olympiad">Advanced &amp; Olympiad</option>
            </select>

            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value as LanguageMedium | "All")}
              className="rounded-xl border border-slate-800 bg-black px-3 py-2 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
            >
              <option value="All">All Languages</option>
              <option value="Hinglish">Hinglish</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>

        {selectedSubject === "Chemistry" && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/80">
            <span className="text-[11px] text-slate-400 mr-1">Chemistry Branch:</span>
            {["All", "Physical", "Organic", "Inorganic"].map((branch) => (
              <button
                key={branch}
                type="button"
                onClick={() => setChemSubBranch(branch)}
                className={
                  chemSubBranch === branch
                    ? "rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-300"
                    : "rounded-lg border border-slate-800 bg-black px-2.5 py-1 text-[11px] text-slate-400 hover:text-white"
                }
              >
                {branch}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Faculty Profile Cards Grid */}
      {filteredFaculty.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-white">No educators match those filters</p>
          <p className="text-xs text-slate-400">
            Try clearing your search query or switching target level/language back to &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredFaculty.map((faculty) => {
            const isPinned = savedTrio[faculty.subject] === faculty.id;
            const isCompared = compareIds.includes(faculty.id);
            const isHighlighted = highlightedFacultyId === faculty.id;
            const authoredBooks = (faculty.authoredBookIds ?? [])
              .map((id) => booksById.get(id))
              .filter((b): b is NonNullable<typeof b> => Boolean(b));

            return (
              <div
                key={faculty.id}
                id={`faculty-${faculty.id}`}
                className={
                  isHighlighted
                    ? "rounded-2xl border-2 border-indigo-400 bg-[#10192E] p-5 flex flex-col justify-between space-y-4 shadow-2xl shadow-indigo-500/15"
                    : "rounded-2xl border border-slate-800 bg-[#0D1424] p-5 flex flex-col justify-between space-y-4 hover:border-sky-400/40 transition shadow-xl"
                }
              >
                <div className="space-y-4">
                  {/* Card Top: Portrait Avatar + Name + Action Pills */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5"><EducatorPortraitBadge name={faculty.name} subject={faculty.subject} size="md" />
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${faculty.avatarGradient} font-display text-lg font-extrabold text-white shadow-lg ring-1 ring-white/15`}
                      >
                        {faculty.initials}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="font-display text-lg font-bold text-white">
                            {faculty.name}
                          </h3>
                          <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-sky-300">
                            {faculty.subject}
                            {faculty.subBranch && faculty.subBranch !== "All Chemistry"
                              ? ` · ${faculty.subBranch}`
                              : ""}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{faculty.shortTitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCompare(faculty.id)}
                        title="Compare educator side-by-side"
                        className={
                          isCompared
                            ? "rounded-xl bg-indigo-500/20 border border-indigo-400/50 p-2 text-indigo-300"
                            : "rounded-xl border border-slate-800 bg-black p-2 text-slate-400 hover:text-white"
                        }
                      >
                        <Scale className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveToTrio(faculty)}
                        title="Pin to My PCM Mentor Trio"
                        className={
                          isPinned
                            ? "rounded-xl bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 inline-flex items-center gap-1"
                            : "rounded-xl border border-slate-800 bg-black px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-slate-700 inline-flex items-center gap-1"
                        }
                      >
                        {isPinned ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Pinned
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3.5 w-3.5" /> Pin
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Quick Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-black px-2.5 py-1 text-slate-300">
                      <Clock className="h-3 w-3 text-sky-400" />
                      {faculty.experienceYears}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-black px-2.5 py-1 text-slate-300">
                      <Target className="h-3 w-3 text-indigo-400" />
                      {faculty.targetLevel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-black px-2.5 py-1 text-slate-300">
                      <Languages className="h-3 w-3 text-emerald-400" />
                      {faculty.language}
                    </span>
                  </div>

                  {/* Authored Books Deep Links (if educator wrote books in library) */}
                  {authoredBooks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {authoredBooks.map((b) => (
                        <Link
                          key={b.id}
                          href={`/study-corner/books?book=${b.id}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/20 transition"
                        >
                          <BookMarked className="h-3 w-3" />
                          Book: {b.title.split("—")[0].trim()}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Detailed Structured Sections */}
                  <div className="space-y-2.5 text-xs border-t border-slate-800/80 pt-3">
                    <div className="flex items-start gap-2">
                      <GraduationCap className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-200">Qualification: </span>
                        <span className="text-slate-300">{faculty.qualification}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MonitorPlay className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-200">Platforms: </span>
                        <span className="text-slate-300">{faculty.platforms.join(" · ")}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-200">Teaching Style: </span>
                        <span className="text-slate-300 leading-relaxed">{faculty.teachingStyle}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <BookOpen className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-200">Best Suited For: </span>
                        <span className="text-slate-300">{faculty.bestFor}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Award className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-200">Achievements &amp; Impact: </span>
                        <span className="text-slate-300 leading-relaxed">{faculty.achievements}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer: Signature Series & Direct YouTube Demo Link */}
                <div className="border-t border-slate-800/80 pt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 truncate max-w-[60%]">
                    Series: <strong className="text-slate-200">{faculty.signatureSeries}</strong>
                  </span>

                  <a
                    href={faculty.demoVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/15 border border-rose-400/35 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/25 transition"
                  >
                    <MonitorPlay className="h-3.5 w-3.5" />
                    Watch Demo Lecture
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Educational Disclaimer */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424]/80 p-4 text-[11px] sm:text-xs text-slate-400 leading-relaxed">
        <strong className="text-slate-200">Note on Educator Profiles:</strong> All qualifications, teaching platforms, and series details listed above are based on publicly available educational records and YouTube/online course directories. Every teacher brings a distinct strength—some excel at foundational intuition, others at rapid JEE Main problem solving or Olympiad-level proofs. No commercial affiliation or ranking is implied.
      </div>

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && compareList.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Side-by-Side Educator Comparison
                </h3>
                <p className="text-xs text-slate-400">
                  Compare pedagogy, experience, and target level to pick the best fit for your study style
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="py-2.5 pr-4 text-slate-400 font-semibold w-36">Criteria</th>
                    {compareList.map((f) => (
                      <th key={f.id} className="py-2.5 px-3 text-white font-bold">
                        {f.name}
                        <span className="block text-[10px] font-normal text-sky-400">
                          {f.subject} · {f.language}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Qualification</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3">{f.qualification}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Experience</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3">{f.experienceYears}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Target Level</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3">{f.targetLevel}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Platforms</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3">{f.platforms.join(", ")}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Teaching Style</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3 leading-relaxed">{f.teachingStyle}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Best For</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3 leading-relaxed">{f.bestFor}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-400">Demo Lecture</td>
                    {compareList.map((f) => (
                      <td key={f.id} className="py-3 px-3">
                        <a
                          href={f.demoVideoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-rose-300 hover:underline"
                        >
                          Watch on YouTube <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PageWrapper() {
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());
  useEffect(() => {
    loadFollowedTeachers().then((rows) => {
      setFollowedIds(new Set(rows.map((r) => r.teacher_id)));
    });
  }, []);
  const handleFollowToggle = async (t: { id?: string; slug?: string; name: string; subject?: string; coaching?: string }) => {
    const tid = String(t.id ?? t.slug ?? t.name);
    const nextRows = await toggleFollowTeacher({
      teacher_id: tid,
      teacher_name: t.name,
      subject: t.subject ?? null,
      institute: t.coaching ?? null,
    });
    setFollowedIds(new Set(nextRows.map((r) => r.teacher_id)));
  };

  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-400">Loading...</div>}>
      <OnlineFacultyPageInner />
    </Suspense>
  );
}
