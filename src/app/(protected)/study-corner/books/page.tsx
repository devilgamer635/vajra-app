// ===== [SECTION: APP / protected / study-corner / books / page] =====
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookMarked, Layers } from "lucide-react";

type SubjectKey = "Physics" | "Chemistry" | "Mathematics";

interface BookEntry {
  title: string;
  author: string;
  category:
    | "Theory & Concept Building"
    | "JEE Main Level Practice"
    | "JEE Advanced Level Problem Solving"
    | "Quick Revision & Formula Handbook"
    | "PYQ Compendium";
  howToUse: string;
}

const BOOKS_CATALOG: Record<SubjectKey, BookEntry[]> = {
  Physics: [
    {
      title: "Concepts of Physics (Vol. 1 & Vol. 2)",
      author: "H.C. Verma",
      category: "Theory & Concept Building",
      howToUse:
        "Read theory carefully and solve Objective I, Objective II, and the last 25 subjective exercises of every chapter.",
    },
    {
      title: "Understanding Physics Series (5 Books)",
      author: "D.C. Pandey (Arihant)",
      category: "JEE Main Level Practice",
      howToUse:
        "Best for structured JEE Main single-choice, numerical value questions, and graded checkpoint drills.",
    },
    {
      title: "Problems in General Physics",
      author: "I.E. Irodov",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Solve selected JEE-relevant problems in Mechanics, Thermodynamics, and Electrodynamics after finishing coaching sheets.",
    },
    {
      title: "Pathfinder for Olympiad & JEE (Advanced) Physics",
      author: "Arvind Tiwari & Sachin Singh",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Use Build Up Your Understanding & Check Your Understanding for Top-500 JEE Advanced rank targeting.",
    },
    {
      title: "Physics Galaxy Revision Checklist & Handbook",
      author: "Ashish Arora",
      category: "Quick Revision & Formula Handbook",
      howToUse:
        "Ideal for 30-minute chapter formula and limiting-case revision right before full mock tests.",
    },
    {
      title: "46 Years Chapter-wise Topic-wise JEE PYQs",
      author: "Disha / Arihant",
      category: "PYQ Compendium",
      howToUse:
        "Solve alongside Vajra PYQ Hub to master exact NTA question framing.",
    },
  ],
  Chemistry: [
    {
      title: "NCERT Chemistry Class 11 & 12 (Part 1 & 2)",
      author: "NCERT",
      category: "Theory & Concept Building",
      howToUse:
        "Read every line, table, graph, and back exercise—over 85% of JEE Main Inorganic & Biomolecules questions come directly from NCERT.",
    },
    {
      title: "Problems in Physical Chemistry",
      author: "Narendra Awasthi (Balaji)",
      category: "JEE Main Level Practice",
      howToUse:
        "Complete Level 1 for JEE Main speed and accuracy; use Level 2 & 3 for JEE Advanced multi-concept numericals.",
    },
    {
      title: "Advanced Problems in Organic Chemistry",
      author: "M.S. Chouhan (Balaji)",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Focus on reaction mechanisms, stereochemistry, and multi-step reagent conversions.",
    },
    {
      title: "Problems in Inorganic Chemistry",
      author: "V.K. Jaiswal",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Essential for Chemical Bonding, Coordination Compounds, and Salt Analysis practice.",
    },
    {
      title: "Concise Inorganic Chemistry (Adapted)",
      author: "J.D. Lee / Sudarsan Guha",
      category: "Theory & Concept Building",
      howToUse:
        "Use selectively as a reference for Coordination Chemistry, Metallurgy, and p-Block exceptions.",
    },
    {
      title: "NCERT Exemplar & Chapter-wise JEE PYQs",
      author: "NCERT / NTA Archive",
      category: "Quick Revision & Formula Handbook",
      howToUse:
        "Revise all named organic reactions, reagent functions, and Physical Chemistry formulas weekly.",
    },
  ],
  Mathematics: [
    {
      title: "Skills in Mathematics Series (7 Books)",
      author: "Dr. S.K. Goyal & Amit M. Agarwal (Arihant)",
      category: "Theory & Concept Building",
      howToUse:
        "Comprehensive theory + solved examples across Coordinate Geometry, Calculus, Algebra, Trigonometry & Vectors.",
    },
    {
      title: "Cengage JEE Main & Advanced Mathematics Series",
      author: "G. Tewani",
      category: "JEE Main Level Practice",
      howToUse:
        "Use Concept Application Exercises and Single-Choice archives to build calculation stamina.",
    },
    {
      title: "Advanced Problems in Mathematics (Black Book)",
      author: "Vikas Gupta & Pankaj Joshi",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Attempt after completing chapter basics to sharpen Calculus, Functions, and Algebra for JEE Advanced.",
    },
    {
      title: "Problems Plus in IIT Mathematics",
      author: "A. Das Gupta",
      category: "JEE Advanced Level Problem Solving",
      howToUse:
        "Classic subjective and multi-concept geometry/algebra problems for deep analytical thinking.",
    },
    {
      title: "Handbook of Mathematics",
      author: "Arihant Experts",
      category: "Quick Revision & Formula Handbook",
      howToUse:
        "Rapid reference for trigonometric identities, indefinite integrals, conic properties & 3D formulas.",
    },
    {
      title: "2019–2025 NTA JEE Main Shift-wise PYQ Bank",
      author: "Vajra PYQ Hub",
      category: "PYQ Compendium",
      howToUse:
        "Practice recent 2023–2025 shifts under timed conditions—recent JEE Main Maths requires high speed.",
    },
  ],
};

const CATEGORIES = [
  "All Categories",
  "Theory & Concept Building",
  "JEE Main Level Practice",
  "JEE Advanced Level Problem Solving",
  "Quick Revision & Formula Handbook",
  "PYQ Compendium",
] as const;

export default function DedicatedBooksPage() {
  const [subject, setSubject] = useState<SubjectKey>("Physics");
  const [selectedCat, setSelectedCat] = useState<string>("All Categories");

  const books = BOOKS_CATALOG[subject].filter(
    (b) => selectedCat === "All Categories" || b.category === selectedCat
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Categorized Best Books
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Select a subject and filter by Theory, JEE Main, JEE Advanced, Revision, or PYQs
            </p>
          </div>

          <div className="flex gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] p-1">
            {(["Physics", "Chemistry", "Mathematics"] as SubjectKey[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubject(sub)}
                className={
                  subject === sub
                    ? "rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
                    : "rounded-lg px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                }
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={
              selectedCat === cat
                ? "rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
                : "rounded-full border border-slate-800 bg-[#0D1424] px-3.5 py-1.5 text-xs text-slate-300 hover:border-slate-700"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {books.map((book) => (
          <article
            key={book.title}
            className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              <Layers className="h-3 w-3" /> {book.category}
            </span>

            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-sky-400 shrink-0" />
                {book.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-400">by {book.author}</p>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 border-t border-slate-800/80 pt-3">
              {book.howToUse}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
