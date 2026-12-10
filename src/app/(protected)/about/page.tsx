// ===== [SECTION: APP / protected / about / page] =====
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  Swords,
  Library,
  Share2,
  Bot,
  Gem,
  Users,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: BookOpenCheck,
    title: "PYQ Hub",
    body: "Solve real past-year questions across JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE sorted by chapter, topic, and year with KaTeX equations, zoomable diagrams, and a dedicated numerical keypad.",
  },
  {
    icon: Swords,
    title: "Exam-Adaptive Mock Arena",
    body: "Every exam automatically switches its marking scheme, question types, section rules, and pre-test instructions to match the official pattern (+4/-1 for JEE Main, +3/-1 for BITSAT, +1/0 for EAPCET/MHT CET/VITEEE).",
  },
  {
    icon: Library,
    title: "Study Corner",
    body: "All-in-one revision hub featuring interactive chapter-wise Flashcards across every Class 11 & 12 chapter of Physics, Chemistry, and Maths, Short Notes, Exam Guides, Best Books, Top Faculty, and a Pomodoro Study Timer.",
  },
  {
    icon: Share2,
    title: "Tough Qs Network",
    body: "Encountered a tricky question while solving? Post it to the shared student feed so peers across Vajra can view it, share approaches, and jump straight into Connect to discuss.",
  },
  {
    icon: Bot,
    title: "Strike AI Mentor",
    body: "Instant step-by-step doubt solver powered by Gemini for Physics, Chemistry, and Maths concepts, derivations, and alternative solving shortcuts.",
  },
  {
    icon: Users,
    title: "Connect & Settings",
    body: "Open Settings to copy your Unique Vajra ID, edit your display name or photo, and add friends. Then hop into Connect for clean, mobile-friendly study rooms and direct peer chats.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-14 pt-2">
      {/* Header with clean vertical spacing */}
      <div className="space-y-4 border-b border-slate-800 pb-6">
        <div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/40 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
          </Link>
        </div>

        <div className="space-y-2.5 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
            <Sparkles className="h-3.5 w-3.5" /> About Vajra
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Your Complete Engineering Entrance Workspace
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
            Vajra brings together official PYQs, exam-accurate CBT mocks, chapter-wise revision flashcards, AI doubt-solving, and peer problem-sharing in one fast, distraction-free platform built for Indian engineering aspirants.
          </p>
        </div>
      </div>

      {/* What's Inside Vajra */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white">Core Features &amp; How to Use Them</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-400/20">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-bold text-white">{f.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-400">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How to Earn Diamonds & Connect */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-cyan-500/25 bg-[#0D1424] p-5 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Gem className="h-4 w-4 text-cyan-400" /> How to Earn Diamonds
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc pl-5">
            <li><strong className="text-white">+1 Diamond</strong> for every PYQ you solve correctly.</li>
            <li><strong className="text-white">Daily Streak Bonus</strong> when you hit your daily question goal consistently.</li>
            <li><strong className="text-white">Mock Arena Rewards</strong> upon completing timed full or custom mock tests.</li>
            <li><strong className="text-white">Active Focus Milestones</strong> credited automatically during uninterrupted study sessions.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-500/25 bg-[#0D1424] p-5 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Users className="h-4 w-4 text-emerald-400" /> How to Connect with Peers
          </h2>
          <ol className="space-y-2 text-xs sm:text-sm text-slate-300 list-decimal pl-5">
            <li>Open <Link href="/settings" className="text-sky-400 underline">Settings</Link> to copy your Unique Vajra ID (e.g., <span className="font-mono text-white">VJR-XXXXXX</span>).</li>
            <li>Add your study partners using their Unique Vajra ID right inside Settings.</li>
            <li>Share tricky problems in <Link href="/practice" className="text-sky-400 underline">Tough Qs Network</Link> and tap <strong className="text-white">Discuss in Connect</strong> to solve together live.</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
