"use client";
import { NcertActiveRecallDrill } from "@/components/study/NcertActiveRecallDrill";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Flame,
  Search,
} from "lucide-react";

type SubjectKey = "Physics" | "Chemistry" | "Mathematics";
type ClassLevel = 11 | 12;

interface NcertChapter {
  id: string;
  subject: SubjectKey;
  classLevel: ClassLevel;
  part: "Part I" | "Part II" | "Full Book";
  chNo: number;
  title: string;
  pdfCode: string;
  highYield?: boolean;
}

const NCERT_CATALOG: NcertChapter[] = [
  // PHYSICS CLASS 11 (keph1 / keph2)
  { id: "p11-1", subject: "Physics", classLevel: 11, part: "Part I", chNo: 1, title: "Units and Measurements", pdfCode: "keph101", highYield: true },
  { id: "p11-2", subject: "Physics", classLevel: 11, part: "Part I", chNo: 2, title: "Motion in a Straight Line", pdfCode: "keph102", highYield: true },
  { id: "p11-3", subject: "Physics", classLevel: 11, part: "Part I", chNo: 3, title: "Motion in a Plane", pdfCode: "keph103" },
  { id: "p11-4", subject: "Physics", classLevel: 11, part: "Part I", chNo: 4, title: "Laws of Motion", pdfCode: "keph104", highYield: true },
  { id: "p11-5", subject: "Physics", classLevel: 11, part: "Part I", chNo: 5, title: "Work, Energy and Power", pdfCode: "keph105", highYield: true },
  { id: "p11-6", subject: "Physics", classLevel: 11, part: "Part I", chNo: 6, title: "System of Particles and Rotational Motion", pdfCode: "keph106", highYield: true },
  { id: "p11-7", subject: "Physics", classLevel: 11, part: "Part I", chNo: 7, title: "Gravitation", pdfCode: "keph107", highYield: true },
  { id: "p11-8", subject: "Physics", classLevel: 11, part: "Part II", chNo: 8, title: "Mechanical Properties of Solids", pdfCode: "keph201" },
  { id: "p11-9", subject: "Physics", classLevel: 11, part: "Part II", chNo: 9, title: "Mechanical Properties of Fluids", pdfCode: "keph202" },
  { id: "p11-10", subject: "Physics", classLevel: 11, part: "Part II", chNo: 10, title: "Thermal Properties of Matter", pdfCode: "keph203" },
  { id: "p11-11", subject: "Physics", classLevel: 11, part: "Part II", chNo: 11, title: "Thermodynamics", pdfCode: "keph204", highYield: true },
  { id: "p11-12", subject: "Physics", classLevel: 11, part: "Part II", chNo: 12, title: "Kinetic Theory", pdfCode: "keph205", highYield: true },
  { id: "p11-13", subject: "Physics", classLevel: 11, part: "Part II", chNo: 13, title: "Oscillations", pdfCode: "keph206" },
  { id: "p11-14", subject: "Physics", classLevel: 11, part: "Part II", chNo: 14, title: "Waves", pdfCode: "keph207" },

  // PHYSICS CLASS 12 (leph1 / leph2)
  { id: "p12-1", subject: "Physics", classLevel: 12, part: "Part I", chNo: 1, title: "Electric Charges and Fields", pdfCode: "leph101", highYield: true },
  { id: "p12-2", subject: "Physics", classLevel: 12, part: "Part I", chNo: 2, title: "Electrostatic Potential and Capacitance", pdfCode: "leph102", highYield: true },
  { id: "p12-3", subject: "Physics", classLevel: 12, part: "Part I", chNo: 3, title: "Current Electricity", pdfCode: "leph103", highYield: true },
  { id: "p12-4", subject: "Physics", classLevel: 12, part: "Part I", chNo: 4, title: "Moving Charges and Magnetism", pdfCode: "leph104", highYield: true },
  { id: "p12-5", subject: "Physics", classLevel: 12, part: "Part I", chNo: 5, title: "Magnetism and Matter", pdfCode: "leph105" },
  { id: "p12-6", subject: "Physics", classLevel: 12, part: "Part I", chNo: 6, title: "Electromagnetic Induction", pdfCode: "leph106", highYield: true },
  { id: "p12-7", subject: "Physics", classLevel: 12, part: "Part I", chNo: 7, title: "Alternating Current", pdfCode: "leph107", highYield: true },
  { id: "p12-8", subject: "Physics", classLevel: 12, part: "Part I", chNo: 8, title: "Electromagnetic Waves", pdfCode: "leph108", highYield: true },
  { id: "p12-9", subject: "Physics", classLevel: 12, part: "Part II", chNo: 9, title: "Ray Optics and Optical Instruments", pdfCode: "leph201", highYield: true },
  { id: "p12-10", subject: "Physics", classLevel: 12, part: "Part II", chNo: 10, title: "Wave Optics", pdfCode: "leph202" },
  { id: "p12-11", subject: "Physics", classLevel: 12, part: "Part II", chNo: 11, title: "Dual Nature of Radiation and Matter", pdfCode: "leph203", highYield: true },
  { id: "p12-12", subject: "Physics", classLevel: 12, part: "Part II", chNo: 12, title: "Atoms", pdfCode: "leph204", highYield: true },
  { id: "p12-13", subject: "Physics", classLevel: 12, part: "Part II", chNo: 13, title: "Nuclei", pdfCode: "leph205", highYield: true },
  { id: "p12-14", subject: "Physics", classLevel: 12, part: "Part II", chNo: 14, title: "Semiconductor Electronics", pdfCode: "leph206", highYield: true },

  // CHEMISTRY CLASS 11 (kech1 / kech2)
  { id: "c11-1", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 1, title: "Some Basic Concepts of Chemistry", pdfCode: "kech101", highYield: true },
  { id: "c11-2", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 2, title: "Structure of Atom", pdfCode: "kech102", highYield: true },
  { id: "c11-3", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 3, title: "Classification of Elements and Periodicity", pdfCode: "kech103", highYield: true },
  { id: "c11-4", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 4, title: "Chemical Bonding and Molecular Structure", pdfCode: "kech104", highYield: true },
  { id: "c11-5", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 5, title: "Thermodynamics", pdfCode: "kech105", highYield: true },
  { id: "c11-6", subject: "Chemistry", classLevel: 11, part: "Part I", chNo: 6, title: "Equilibrium", pdfCode: "kech106", highYield: true },
  { id: "c11-7", subject: "Chemistry", classLevel: 11, part: "Part II", chNo: 7, title: "Redox Reactions", pdfCode: "kech201" },
  { id: "c11-8", subject: "Chemistry", classLevel: 11, part: "Part II", chNo: 8, title: "Organic Chemistry: Basic Principles & Techniques", pdfCode: "kech202", highYield: true },
  { id: "c11-9", subject: "Chemistry", classLevel: 11, part: "Part II", chNo: 9, title: "Hydrocarbons", pdfCode: "kech203", highYield: true },

  // CHEMISTRY CLASS 12 (lech1 / lech2)
  { id: "c12-1", subject: "Chemistry", classLevel: 12, part: "Part I", chNo: 1, title: "Solutions", pdfCode: "lech101", highYield: true },
  { id: "c12-2", subject: "Chemistry", classLevel: 12, part: "Part I", chNo: 2, title: "Electrochemistry", pdfCode: "lech102", highYield: true },
  { id: "c12-3", subject: "Chemistry", classLevel: 12, part: "Part I", chNo: 3, title: "Chemical Kinetics", pdfCode: "lech103", highYield: true },
  { id: "c12-4", subject: "Chemistry", classLevel: 12, part: "Part I", chNo: 4, title: "The d- and f-Block Elements", pdfCode: "lech104", highYield: true },
  { id: "c12-5", subject: "Chemistry", classLevel: 12, part: "Part I", chNo: 5, title: "Coordination Compounds", pdfCode: "lech105", highYield: true },
  { id: "c12-6", subject: "Chemistry", classLevel: 12, part: "Part II", chNo: 6, title: "Haloalkanes and Haloarenes", pdfCode: "lech201", highYield: true },
  { id: "c12-7", subject: "Chemistry", classLevel: 12, part: "Part II", chNo: 7, title: "Alcohols, Phenols and Ethers", pdfCode: "lech202", highYield: true },
  { id: "c12-8", subject: "Chemistry", classLevel: 12, part: "Part II", chNo: 8, title: "Aldehydes, Ketones and Carboxylic Acids", pdfCode: "lech203", highYield: true },
  { id: "c12-9", subject: "Chemistry", classLevel: 12, part: "Part II", chNo: 9, title: "Amines", pdfCode: "lech204", highYield: true },
  { id: "c12-10", subject: "Chemistry", classLevel: 12, part: "Part II", chNo: 10, title: "Biomolecules", pdfCode: "lech205", highYield: true },

  // MATHEMATICS CLASS 11 (kemh1)
  { id: "m11-1", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 1, title: "Sets", pdfCode: "kemh101" },
  { id: "m11-2", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 2, title: "Relations and Functions", pdfCode: "kemh102", highYield: true },
  { id: "m11-3", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 3, title: "Trigonometric Functions", pdfCode: "kemh103" },
  { id: "m11-4", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 4, title: "Complex Numbers and Quadratic Equations", pdfCode: "kemh104", highYield: true },
  { id: "m11-5", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 5, title: "Linear Inequalities", pdfCode: "kemh105" },
  { id: "m11-6", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 6, title: "Permutations and Combinations", pdfCode: "kemh106", highYield: true },
  { id: "m11-7", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 7, title: "Binomial Theorem", pdfCode: "kemh107", highYield: true },
  { id: "m11-8", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 8, title: "Sequences and Series", pdfCode: "kemh108", highYield: true },
  { id: "m11-9", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 9, title: "Straight Lines", pdfCode: "kemh109", highYield: true },
  { id: "m11-10", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 10, title: "Conic Sections", pdfCode: "kemh110", highYield: true },
  { id: "m11-11", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 11, title: "Introduction to Three Dimensional Geometry", pdfCode: "kemh111" },
  { id: "m11-12", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 12, title: "Limits and Derivatives", pdfCode: "kemh112", highYield: true },
  { id: "m11-13", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 13, title: "Statistics", pdfCode: "kemh113", highYield: true },
  { id: "m11-14", subject: "Mathematics", classLevel: 11, part: "Full Book", chNo: 14, title: "Probability", pdfCode: "kemh114", highYield: true },

  // MATHEMATICS CLASS 12 (lemh1 / lemh2)
  { id: "m12-1", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 1, title: "Relations and Functions", pdfCode: "lemh101", highYield: true },
  { id: "m12-2", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 2, title: "Inverse Trigonometric Functions", pdfCode: "lemh102" },
  { id: "m12-3", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 3, title: "Matrices", pdfCode: "lemh103", highYield: true },
  { id: "m12-4", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 4, title: "Determinants", pdfCode: "lemh104", highYield: true },
  { id: "m12-5", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 5, title: "Continuity and Differentiability", pdfCode: "lemh105", highYield: true },
  { id: "m12-6", subject: "Mathematics", classLevel: 12, part: "Part I", chNo: 6, title: "Application of Derivatives", pdfCode: "lemh106", highYield: true },
  { id: "m12-7", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 7, title: "Integrals", pdfCode: "lemh201", highYield: true },
  { id: "m12-8", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 8, title: "Application of Integrals", pdfCode: "lemh202", highYield: true },
  { id: "m12-9", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 9, title: "Differential Equations", pdfCode: "lemh203", highYield: true },
  { id: "m12-10", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 10, title: "Vector Algebra", pdfCode: "lemh204", highYield: true },
  { id: "m12-11", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 11, title: "Three Dimensional Geometry", pdfCode: "lemh205", highYield: true },
  { id: "m12-12", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 12, title: "Linear Programming", pdfCode: "lemh206" },
  { id: "m12-13", subject: "Mathematics", classLevel: 12, part: "Part II", chNo: 13, title: "Probability", pdfCode: "lemh207", highYield: true },
];

const SUBJECTS: SubjectKey[] = ["Physics", "Chemistry", "Mathematics"];
const CLASSES: ClassLevel[] = [11, 12];
const STORAGE_KEY = "virtus_ncert_read_chapters_v1";

export default function NcertGoThroughPage() {
  const [subject, setSubject] = useState<SubjectKey>("Physics");
  const [classLevel, setClassLevel] = useState<ClassLevel>(11);
  const [search, setSearch] = useState("");
  const [readIds, setReadIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") setReadIds(parsed);
      }
    } catch {}
  }, []);

  const toggleRead = (id: string) => {
    setReadIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const sectionChapters = useMemo(
    () =>
      NCERT_CATALOG.filter(
        (c) => c.subject === subject && c.classLevel === classLevel
      ),
    [subject, classLevel]
  );

  const visibleChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sectionChapters;
    return sectionChapters.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.part.toLowerCase().includes(q) ||
        String(c.chNo).includes(q)
    );
  }, [sectionChapters, search]);

  const completedInSection = useMemo(
    () => sectionChapters.filter((c) => readIds[c.id]).length,
    [sectionChapters, readIds]
  );
  const completionPct =
    sectionChapters.length > 0 ? Math.round((completedInSection / sectionChapters.length) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6 pb-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-2.5 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner</Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <BookOpen className="h-6 w-6 text-cyan-400" /> NCERT Go-Through
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Official rationalized Class 11 &amp; 12 NCERT chapter PDFs for Physics, Chemistry, and Mathematics.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] px-4 py-3 min-w-[210px]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
              {subject} &middot; Class {classLevel}
            </span>
            <span className="font-mono font-bold text-cyan-300">
              {completedInSection}/{sectionChapters.length} ({completionPct}%)
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <NcertActiveRecallDrill />

      <div className="flex flex-wrap items-center gap-2">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                subject === s
                  ? "border-cyan-400 bg-cyan-500/15 text-cyan-200 shadow-[0_0_12px_-4px_rgba(34,211,238,0.5)]"
                  : "border-white/10 bg-[#0b1324] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
          <span className="mx-1 hidden sm:inline-block h-5 w-px bg-white/10" />
          {CLASSES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setClassLevel(c)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                classLevel === c
                  ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                  : "border-white/10 bg-[#0b1324] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              Class {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapter..."
            className="w-full rounded-xl border border-white/10 bg-[#0b1324] pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Chapter Cards Grid */}
      <div className="grid gap-3 sm:grid-cols-2">
        {visibleChapters.map((ch) => {
          const isRead = Boolean(readIds[ch.id]);
          const pdfUrl = `https://ncert.nic.in/textbook/pdf/${ch.pdfCode}.pdf`;

          return (
            <div
              key={ch.id}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                isRead
                  ? "border-emerald-400/35 bg-emerald-500/[0.06]"
                  : "border-slate-800/90 bg-[#0b1324] hover:border-slate-700"
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleRead(ch.id)}
                  aria-label={isRead ? "Mark unread" : "Mark read"}
                  className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-300 transition"
                >
                  {isRead ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase text-cyan-300">
                      Ch {ch.chNo}
                    </span>
                    <span className="rounded border border-white/10 bg-[#070b14] px-1.5 py-0.5 text-[10px] text-slate-400">
                      {ch.part}
                    </span>
                    {ch.highYield && (
                      <span className="inline-flex items-center gap-0.5 rounded border border-amber-400/35 bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                        <Flame className="h-2.5 w-2.5" /> High Yield
                      </span>
                    )}
                  </div>
                  <h2
                    className={`mt-1 text-sm font-bold leading-snug ${
                      isRead ? "text-emerald-200 line-through decoration-emerald-400/60" : "text-white"
                    }`}
                  >
                    {ch.title}
                  </h2>
                </div>
              </div>

              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
              >
                PDF <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          );
        })}

        {visibleChapters.length === 0 && (
          <div className="sm:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1324] p-8 text-center text-xs text-slate-400">
            No NCERT chapters match your search.
          </div>
        )}
      </div>
    </div>
  );
}
