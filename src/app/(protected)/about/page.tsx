// ===== [SECTION: APP / protected / about / page] =====
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Swords,
  Library,
  Share2,
  Bot,
  Gem,
  Users,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const FEATURES = [
  {
    icon: BookOpenCheck,
    title: "PYQ Arena",
    href: "/pyq",
    cta: "Open PYQ Arena",
    body: "Analyze chapter trends, weightage, and year windows (1Y to All Years), then switch into distraction-free practice with per-question stopwatches, hints, bookmarks, and KaTeX solutions.",
  },
  {
    icon: Swords,
    title: "Exam-Authentic Mock Arena",
    href: "/mock",
    cta: "Open Mock Arena",
    body: "Configure custom or full-length tests across JEE Main (NTA), JEE Advanced, BITSAT, VITEEE, MHT CET & TG EAPCETâ€”complete with pre-test briefings, locked CBT mode, and deep post-test analytics.",
  },
  {
    icon: Library,
    title: "Study Corner",
    href: "/study-corner",
    cta: "Open Study Corner",
    body: "All-in-one revision hub featuring chapter-wise Flashcards across Class 11 & 12 Physics, Chemistry, and Maths, Short Notes, Exam Guides, Recommended Books, Faculty, and a Focus Timer.",
  },
  {
    icon: Share2,
    title: "Tough Qs Network",
    href: "/practice",
    cta: "Explore Tough Qs",
    body: "Stuck on a tricky problem? Post it to the shared student feed so peers across VIRTUS can inspect it, share approaches, and jump straight into Connect to discuss together.",
  },
  {
    icon: Bot,
    title: "Strike AI Mentor",
    href: "/strike-ai",
    cta: "Ask Strike AI",
    body: "Step-by-step doubt solver powered by Gemini for Physics, Chemistry, and Maths concepts, derivations, and alternative solving shortcuts.",
  },
  {
    icon: GraduationCap,
    title: "Academic Profile & Connect",
    href: "/settings",
    cta: "Manage Profile",
    body: "Set your Class, Stream, and Targeted Exams in Settings, copy your Unique VIRTUS ID to add study partners, and collaborate in real-time study rooms inside Connect.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-14 pt-1">
      {/* Header */}
      <div className="space-y-3.5 border-b border-slate-800 pb-6">
        <div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/40 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
          </Link>
        </div>

        <div className="space-y-2 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-300">
            <Sparkles className="h-3.5 w-3.5" /> About VIRTUS
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Your Focused Engineering Entrance Workspace
          </h1>
          <p className="max-w-3xl text-xs sm:text-base leading-relaxed text-slate-300">
            VIRTUS brings together chapter-analyzed PYQs, exam-authentic CBT mocks, active revision tools, AI doubt-solving, and peer study rooms in one fast, distraction-free platform.
          </p>
        </div>
      </div>

      {/* Core Modules */}
      <section className="space-y-3.5">
        <h2 className="font-display text-base sm:text-lg font-bold text-white">
          Core Modules &amp; How They Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3 hover:border-slate-700 transition"
              >
                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-400/25">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                    {f.body}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={f.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-cyan-300 transition"
                  >
                    {f.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Diamonds & Peer Collaboration */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-cyan-500/25 bg-[#0D1424] p-5 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Gem className="h-4 w-4 text-cyan-400" /> Earning Diamonds &amp; Referrals
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc pl-5">
            <li>
              <strong className="text-white">+1 Diamond</strong> for every PYQ you solve correctly.
            </li>
            <li>
              <strong className="text-white">Daily Streak Bonus</strong> when you stay consistent with your daily goal.
            </li>
            <li>
              <strong className="text-white">Mock Arena &amp; Focus Rewards</strong> credited upon completing tests and study sessions.
            </li>
            <li>
              <strong className="text-white">Refer &amp; Earn</strong> by sharing your Unique VIRTUS ID from{" "}
              <Link href="/settings" className="text-cyan-300 underline">
                Settings
              </Link>{" "}
              with study peers.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-500/25 bg-[#0D1424] p-5 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Users className="h-4 w-4 text-emerald-400" /> Connecting with Study Peers
          </h2>
          <ol className="space-y-2 text-xs sm:text-sm text-slate-300 list-decimal pl-5">
            <li>
              Open{" "}
              <Link href="/settings" className="text-sky-400 underline">
                Settings
              </Link>{" "}
              or{" "}
              <Link href="/connect" className="text-sky-400 underline">
                Connect
              </Link>{" "}
              to copy your Unique VIRTUS ID (e.g.{" "}
              <span className="font-mono text-white">VJR-XXXXXX</span>).
            </li>
            <li>
              Send a friend request using a classmate&apos;s VIRTUS IDâ€”once accepted, direct chat unlocks immediately.
            </li>
            <li>
              Create focused study groups or jump into the shared{" "}
              <strong className="text-white">JEE Doubts &amp; Tough Qs</strong> room to discuss solutions together.
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
