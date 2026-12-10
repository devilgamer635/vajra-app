// ===== [SECTION: APP / protected / study-corner / exam-guide / page] =====
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const EXAM_GUIDES = [
  {
    name: "JEE Main (NTA)",
    pattern: "75 Qs (25 Phy + 25 Chem + 25 Maths) · 300 Marks · 180 Mins",
    marking: "+4 Correct / -1 Incorrect (both Section A MCQ & Section B Numerical)",
    tip: "Target 99+ percentile (~185–210 marks) by mastering NCERT Chemistry + high-weightage Physics/Maths PYQs.",
  },
  {
    name: "JEE Advanced (IIT)",
    pattern: "Paper 1 & Paper 2 · 3 Hours Each · Multi-Concept Format",
    marking: "Single (+3/-1), Multi-Correct (+4/-2 partial), Numerical (+4/0)",
    tip: "Focus on deep conceptual derivations, multi-chapter links, and zero guesswork on -2 sections.",
  },
  {
    name: "BITSAT (BITS Pilani)",
    pattern: "130 Qs (Phy 30, Chem 30, Eng & LR 30, Maths 40) · 390 Marks · 180 Mins",
    marking: "+3 Correct / -1 Incorrect",
    tip: "Speed is everything (~80 sec/question). Keep formulas sharp and skip time sinks early.",
  },
  {
    name: "TG EAPCET (Telangana)",
    pattern: "160 Qs (Maths 80, Physics 40, Chemistry 40) · 160 Marks · 180 Mins",
    marking: "+1 Correct / 0 Negative Marking",
    tip: "Zero negative marking means 100% attempt rate is mandatory. Prioritize speed in Maths.",
  },
  {
    name: "MHT CET (Maharashtra)",
    pattern: "150 Qs (Phy 50, Chem 50 [1m each] + Maths 50 [2m each]) · 200 Marks · 180 Mins",
    marking: "+1 / +2 Correct · 0 Negative Marking",
    tip: "80% weightage comes from Class 12th syllabus and 20% from Class 11th.",
  },
  {
    name: "VITEEE (VIT)",
    pattern: "125 Qs (Maths 40, Phy 35, Chem 35, Aptitude 10, English 5) · 150 Mins",
    marking: "+1 Correct / 0 Negative Marking",
    tip: "No negative marking—attempt every question within the 2.5-hour window.",
  },
];

export default function DedicatedExamGuidePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Know the Exam</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Official patterns, marking schemes &amp; preparation strategy for all 6 engineering entrances
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXAM_GUIDES.map((ex) => (
          <div
            key={ex.name}
            className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-2.5"
          >
            <h2 className="font-display text-base sm:text-lg font-bold text-white">{ex.name}</h2>
            <p className="text-xs font-mono text-sky-400">{ex.pattern}</p>
            <p className="text-xs font-semibold text-emerald-300">Marking: {ex.marking}</p>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{ex.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====