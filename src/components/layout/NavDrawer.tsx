// ===== [SECTION: LAYOUT / NavDrawer] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  BookOpenCheck,
  Swords,
  Compass,
  Bot,
  Library,
  MessageCircle,
  Settings,
  Info,
  Home,
  LogOut,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { VajraLogo } from "@/components/ui/VajraLogo";
import { DiamondBadge } from "@/components/ui/DiamondBadge";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Profile } from "@/types/database.types";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
}

const NAV_MODULES = [
  { href: "/home", label: "Home Dashboard", tag: "Core", icon: Home },
  { href: "/pyq", label: "PYQ Hub", tag: "Flagship", icon: BookOpenCheck },
  { href: "/mock", label: "Mock Arena", tag: "Live NTA", icon: Swords },
  { href: "/practice", label: "Practice Arena", tag: "Live", icon: Compass },
  { href: "/strike-ai", label: "Strike AI", tag: "AI", icon: Bot },
  { href: "/study-corner", label: "Study Corner", tag: "Live", icon: Library },
  { href: "/connect", label: "Connect", tag: "Live", icon: MessageCircle },
  { href: "/about", label: "About Us", tag: "Info", icon: Info },
];

export function NavDrawer({ open, onClose, profile }: NavDrawerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        if (settingsOpen) setSettingsOpen(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose, settingsOpen]);

  useEffect(() => {
    if (!open) setSettingsOpen(false);
  }, [open]);

  const handleLogout = async () => {
    onClose();
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/auth");
    router.refresh();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="VAJRA Navigation Menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            drag="x"
            dragConstraints={{ left: -240, right: 0 }}
            dragElastic={0.1}
            onDragEnd={(_, info) => {
              if (info.offset.x < -75) onClose();
            }}
            className="fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-[320px] flex-col border-r border-vajra-ice/15 bg-[#070B19]/95 backdrop-blur-2xl safe-top safe-bottom"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              {settingsOpen ? (
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Menu
                </button>
              ) : (
                <VajraLogo size="sm" />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation drawer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-vajra-cyan/50 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {settingsOpen ? (
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-xs">
                <div>
                  <h2 className="font-display text-sm font-bold text-white">Settings &amp; Profile</h2>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Account details, study goals &amp; VAJRA stats
                  </p>
                </div>

                {profile && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">
                        {profile.full_name}
                      </span>
                      <DiamondBadge tierId={profile.current_tier_id} size="sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                      <div className="rounded-lg bg-slate-950/80 p-2 border border-white/5">
                        <p className="text-slate-400">User ID</p>
                        <p className="font-mono font-semibold text-vajra-cyan truncate">
                          {profile.user_code}
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-950/80 p-2 border border-white/5">
                        <p className="text-slate-400">Class</p>
                        <p className="font-semibold text-white">{profile.student_class}</p>
                      </div>
                      <div className="rounded-lg bg-slate-950/80 p-2 border border-white/5">
                        <p className="text-slate-400">Diamonds</p>
                        <p className="font-mono font-semibold text-cyan-300">
                          {profile.vajra_gems_balance}
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-950/80 p-2 border border-white/5">
                        <p className="text-slate-400">Daily Streak</p>
                        <p className="font-mono font-semibold text-amber-300">
                          {profile.daily_streak} days
                        </p>
                      </div>
                    </div>
                    <div className="pt-1 text-[11px] text-slate-400 space-y-1">
                      <p>
                        Username: <span className="text-slate-200">@{profile.username}</span>
                      </p>
                      <p>
                        Institute:{" "}
                        <span className="text-slate-200">{profile.coaching_institute}</span>
                      </p>
                      <p>
                        Daily Goal:{" "}
                        <span className="font-mono text-slate-200">
                          {profile.daily_goal_questions} Qs/day
                        </span>
                      </p>
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
                  <p className="font-semibold text-white">Workspace Preferences</p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    • Instant client-side answer check + background sync enabled
                    <br />• Prefetch overhead reduced on card grids
                    <br />• Manage avatar &amp; display name inside Connect Hub
                  </p>
                  <Link
                    href="/connect"
                    onClick={onClose}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 transition"
                  >
                    Open Connect Profile Settings
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {profile && (
                  <div className="mx-4 mt-4 rounded-2xl vajra-glass vajra-prism-border p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate font-display text-sm font-bold text-white">
                        {profile.full_name}
                      </p>
                      <DiamondBadge tierId={profile.current_tier_id} size="sm" />
                    </div>
                    <p className="mt-1 font-mono text-xs text-vajra-cyan">
                      {profile.user_code} · {profile.student_class}
                    </p>
                  </div>
                )}

                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
                  {NAV_MODULES.map((item) => {
                    const Icon = item.icon;
                    const active =
                      pathname === item.href ||
                      (item.href !== "/home" && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={false}
                        onClick={onClose}
                        className={cn(
                          "group flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-medium transition-all",
                          active
                            ? "bg-gradient-to-r from-vajra-cyan/20 via-vajra-blue/15 to-vajra-violet/20 text-white vajra-prism-border shadow-neon-cyan"
                            : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className={cn(
                              "h-4 w-4 transition-colors",
                              active
                                ? "text-vajra-cyan"
                                : "text-slate-400 group-hover:text-vajra-cyan"
                            )}
                          />
                          <span>{item.label}</span>
                        </span>

                        <span className="flex items-center gap-1.5">
                          {item.tag === "Soon" && (
                            <span className="rounded-full bg-vajra-violet/20 px-2 py-0.5 text-[10px] font-semibold text-vajra-violet">
                              Soon
                            </span>
                          )}
                          <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="group flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white transition-all"
                  >
                    <span className="flex items-center gap-3">
                      <Settings className="h-4 w-4 text-slate-400 group-hover:text-vajra-cyan transition-colors" />
                      <span>Settings</span>
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </nav>
              </>
            )}

            <div className="border-t border-white/10 p-4 space-y-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                Log Out
              </button>

              <p className="text-center text-xs tracking-wide text-slate-400">
                Made in India{" "}
                <span
                  aria-label="love"
                  className="inline-block text-vajra-pink drop-shadow-[0_0_8px_rgba(255,61,203,0.9)] animate-pulse"
                >
                  ♥
                </span>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====
