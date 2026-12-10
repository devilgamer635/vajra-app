// ===== [SECTION: APP / protected / practice / page] =====
import Link from "next/link";
import { ArrowLeft, Compass, Zap, Target, BookOpenCheck, Swords, ArrowRight } from "lucide-react";

const PRACTICE_MODES = [
  {
    title: "Chapter-Wise PYQ Drill",
    desc: "Pick any Physics, Chemistry, or Mathematics chapter and solve official NTA questions with instant solutions and numerical keypad.",
    href: "/pyq",
    cta: "Launch Chapter PYQs",
    badge: "Recommended",
  },
  {
    title: "Custom Timed Sprint",
    desc: "Create a focused 10, 15, or 25-question speed drill across selected chapters and difficulty levels.",
    href: "/mock",
    cta: "Configure Sprint",
    badge: "Timed CBT",
  },
  {
    title: "Ask Strike AI for Practice Problems",
    desc: "Generate custom conceptual follow-up problems or step-by-step hints on any weak topic.",
    href: "/strike-ai",
    cta: "Open Strike AI",
    badge: "AI Guided",
  },
];

export default function PracticeArenaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12 pt-2">
      <div className="border-b border-slate-800 pb-5 space-y-2">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-400/30">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Practice Arena</h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Targeted drills, speed sprints, and concept reinforcement for JEE Main &amp; Advanced
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRACTICE_MODES.map((mode) => (
          <Link
            key={mode.title}
            href={mode.href}
            prefetch={false}
            className="group rounded-2xl border border-slate-800 bg-[#0D1424] p-5 flex flex-col justify-between space-y-4 hover:border-sky-400/50 transition"
          >
            <div className="space-y-2.5">
              <span className="inline-block rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300 border border-sky-400/20">
                {mode.badge}
              </span>
              <h2 className="font-display text-lg font-bold text-white">{mode.title}</h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-400">{mode.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
              {mode.cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0D1424]/80 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Zap className="h-5 w-5 text-amber-400 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-300">
            Tip: Every solved PYQ earns <strong className="text-cyan-300">+1 Diamond</strong> and updates your daily streak.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/pyq/jee-main/physics"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-400/50 transition"
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-sky-400" /> Physics
          </Link>
          <Link
            href="/pyq/jee-main/chemistry"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-emerald-400/50 transition"
          >
            <Target className="h-3.5 w-3.5 text-emerald-400" /> Chemistry
          </Link>
          <Link
            href="/pyq/jee-main/mathematics"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-indigo-400/50 transition"
          >
            <Swords className="h-3.5 w-3.5 text-indigo-400" /> Maths
          </Link>
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
