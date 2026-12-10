// ===== [SECTION: APP / protected / about / page] =====
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Gem,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Table2,
} from "lucide-react";

export default function AboutVajraPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-14 pt-2">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-400/25">
          <Sparkles className="h-3.5 w-3.5" /> About VAJRA JEE Platform
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Engineered for High-Speed, Zero-Clutter JEE Preparation
        </h1>

        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
          <strong>VAJRA</strong> is a focused study and CBT simulation workspace built specifically for serious JEE Main and JEE Advanced aspirants. Every screen is designed for sub-second interaction, crisp mathematical typography, accurate diagrams and tables, and real progress tracking without distractions.
        </p>
      </div>

      {/* Core Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <BookOpenCheck className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            Structured PYQ Archive (Physics, Chemistry & Mathematics)
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Browse chapter-wise weightage, filter by year, shift, difficulty, topic, or attempt status, bookmark key questions, mark items for review later, and step through solutions with instant keyboard and button navigation.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            Customizable NTA CBT Mock Arena
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Configure custom mocks by exam, subjects, chapters, question count, duration, and difficulty—with an option to include real PYQs, a clear pre-test briefing screen, countdown timer, question palette, and NTA numerical keypad.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
            <ImageIcon className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            KaTeX Equations, Tables & Zoomable Diagrams
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Complex formulas, reaction tables, circuit/geometry/fluid figures, and option diagrams are preserved cleanly and can be clicked to zoom in on a crisp canvas so fine labels never get lost.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
            <Gem className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-white">
            Live Progress Tracking & +1 Diamond Rewards
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Every solved PYQ and completed mock updates your personal dashboard—tracking PYQs solved, tests given, chapters mastered, streaks, and +1 Diamond rewards persisted to your profile.
          </p>
        </div>
      </section>

      {/* Quality & Architecture Details */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424]/90 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-5 w-5 text-sky-400" />
          <h2 className="font-display text-xl font-bold text-white">
            How VAJRA Keeps Question Quality High
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-4 space-y-1.5">
            <p className="flex items-center gap-1.5 font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Automated Quality Guard
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Validates question stems, options, numerical formats, and LaTeX integrity before questions enter the study pool.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-4 space-y-1.5">
            <p className="flex items-center gap-1.5 font-semibold text-white">
              <Table2 className="h-4 w-4 text-sky-400" /> Rich Academic Formatting
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Renders inline and display KaTeX math, structured Markdown tables, and cropped question/option figures seamlessly.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-4 space-y-1.5">
            <p className="flex items-center gap-1.5 font-semibold text-white">
              <CheckCircle2 className="h-4 w-4 text-indigo-400" /> Instant Feedback Loop
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Combines server-verified grading, step-by-step solutions, error tracking, and instant UI transitions built for daily practice.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">
            Built with dedication for JEE aspirants — Made in India ♥
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/pyq"
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              Open PYQ Archive
            </Link>
            <Link
              href="/mock"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-slate-600 transition"
            >
              Open Mock Arena
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====