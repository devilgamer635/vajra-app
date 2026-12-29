// ===== [SECTION: APP / not_found_coming_soon] =====
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#050810] text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0D1424] p-7 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
          <Sparkles className="h-6 w-6" />
        </div>
        <div className="space-y-1.5">
          <span className="inline-block rounded-full bg-sky-500/10 px-3 py-0.5 text-[11px] font-semibold text-sky-300 border border-sky-400/20">
            In Development
          </span>
          <h1 className="font-display text-2xl font-bold text-white">Coming Soon</h1>
          <p className="text-sm leading-relaxed text-slate-400">
            This feature is currently being crafted for VIRTUS. Jump back to your dashboard to keep solving.
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/home"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====

