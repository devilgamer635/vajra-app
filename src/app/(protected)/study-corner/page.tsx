// ===== [SECTION: APP / protected / study-corner / page] =====
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Timer,
  GraduationCap,
  BookMarked,
  StickyNote,
  Compass,
} from "lucide-react";

const STUDY_APPS = [
  {
    href: "/study-corner/flashcards",
    title: "Chapter Flashcards",
    badge: "87 Chapters",
    description:
      "Interactive formula, revision point, and exam-trap decks across all 87 chapters of Class 11th & 12th Physics, Chemistry, and Mathematics.",
    icon: Layers,
    accent: "text-sky-400 bg-sky-500/15 border-sky-400/30",
  },
  {
    href: "/study-corner/timer",
    title: "Focus Timer & Stopwatch",
    badge: "Full Screen",
    description:
      "Dedicated distraction-free study timer app with Pomodoro sprints, deep focus blocks, break intervals, animated progress ring, and stopwatch.",
    icon: Timer,
    accent: "text-emerald-400 bg-emerald-500/15 border-emerald-400/30",
  },
  {
    href: "/study-corner/faculty",
    title: "Best Online Faculty",
    badge: "Subject-Wise",
    description:
      "Detailed subject-wise directory of top JEE Physics, Chemistry, and Mathematics educators with qualifications, platforms, and achievements.",
    icon: GraduationCap,
    accent: "text-indigo-400 bg-indigo-500/15 border-indigo-400/30",
  },
  {
    href: "/study-corner/books",
    title: "Best Books Library",
    badge: "Categorized",
    description:
      "Subject-wise book recommendations organized into Theory & Foundation, JEE Main Practice, JEE Advanced Problem Solving, Revision & PYQs.",
    icon: BookMarked,
    accent: "text-amber-400 bg-amber-500/15 border-amber-400/30",
  },
  {
    href: "/study-corner/notes",
    title: "Short Notes & Mistake Log",
    badge: "Personal",
    description:
      "Save personal formula shortcuts, organic exceptions, and test-mistake reminders tagged by subject for rapid pre-exam review.",
    icon: StickyNote,
    accent: "text-cyan-400 bg-cyan-500/15 border-cyan-400/30",
  },
  {
    href: "/study-corner/exam-guide",
    title: "Know the Exam",
    badge: "6 Exams",
    description:
      "Complete pattern, marking scheme, syllabus weightage, and target score breakdown for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
    icon: Compass,
    accent: "text-violet-400 bg-violet-500/15 border-violet-400/30",
  },
];

export default function StudyCornerHubPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-14 pt-1">
      <div className="space-y-3 border-b border-slate-800 pb-5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Study Corner</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Dedicated standalone revision tools, 87-chapter flashcards, focus timer, faculty guide &amp; categorized books
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {STUDY_APPS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-5 hover:border-sky-400/45 hover:-translate-y-0.5 transition shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={"flex h-11 w-11 items-center justify-center rounded-xl border " + item.accent}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                Open Tool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
