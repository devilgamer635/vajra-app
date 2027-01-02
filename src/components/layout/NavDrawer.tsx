"use client";
import { ENABLE_STRIKE_AI } from "@/lib/features";
// ===== [SECTION: LAYOUT / NavDrawer] =====

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Home,
  BookOpen,
  Swords,
  Bot,
  Library,
  MessageSquare,
  Settings,
  Info,
  LogOut,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Target,
  Globe,
  BellRing,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { VajraLogo } from "@/components/ui/VajraLogo";
import type { Profile } from "@/types/database.types";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
}

interface NavChild {
  href: string;
  label: string;
}

interface NavItem {
  href: string;
  label: string;
  tag?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavChild[];
}

const SEEN_ALERTS_KEY = "virtus_seen_exam_alerts_v1";

const NAV_ITEMS: NavItem[] = [
  { href: "/home", label: "Home Dashboard", icon: Home },
  {
    href: "/pyq",
    label: "PYQ Arena",
    icon: BookOpen,
    children: [
      { href: "/pyq", label: "All Engineering Exams" },
      { href: "/pyq/jee-main", label: "JEE Main" },
      { href: "/pyq/jee-advanced", label: "JEE Advanced" },
    ],
  },
  {
    href: "/mock",
    label: "Mock Arena",
    icon: Swords,
    children: [
      { href: "/mock", label: "Create Mock Test" },
      { href: "/mock/custom", label: "Custom Chapter & PDF Test" },
      { href: "/mock#history", label: "Test History & Analytics" },
    ],
  },
  {
    href: "/study-corner/predictors",
    label: "Predictors",
    tag: "Pro",
    icon: TrendingUp,
    children: [
      { href: "/study-corner/predictors", label: "College & Rank Predictor" },
      { href: "/study-corner/predictors#trends", label: "Recent Year Trends" },
      { href: "/study-corner/predictors#table", label: "Safe / Target / Reach" },
    ],
  },
  {
    href: "/study-corner",
    label: "Study Corner",
    icon: Library,
    children: [
      { href: "/study-corner/mastery", label: "Mastery Hub (87 Ch)" },
      { href: "/study-corner/flashcards", label: "Flashcards" },
      { href: "/study-corner/formula-sprint", label: "Formula Fill-in-Blank Sprint" },
      { href: "/study-corner/study-rooms", label: "Co-Study Pomodoro Rooms" },
      { href: "/study-corner/notes", label: "Short Notes" },
      { href: "/study-corner/mind-maps", label: "Mind Maps" },
      { href: "/study-corner/mistake-log", label: "Mistake Log" },
      { href: "/study-corner/ncert", label: "NCERT Go-Through" },
      { href: "/study-corner/bitsat-sprint", label: "BITSAT Eng & LR Sprint" },
      { href: "/study-corner/battles", label: "1v1 & Group PYQ Battles" },
      { href: "/daily-5", label: "VAJRA Daily 5" },
      { href: "/store", label: "VAJRA Gem Store" },
      { href: "/leaderboard", label: "Global Leaderboard" },
      { href: "/share-card", label: "Share Weekly Card" },
      { href: "/study-corner/leagues", label: "Weekly Accuracy League" },
    ],
  },
  {
    href: "/study-corner/plan-and-conquer",
    label: "Plan & Conquer",
    icon: Target,
    children: [
      { href: "/study-corner/plan-and-conquer", label: "Plan & Conquer Hub" },
      { href: "/study-corner/syllabus", label: "Syllabus Tracker" },
      { href: "/study-corner/schedule", label: "Schedule" },
      { href: "/study-corner/routine", label: "24h Routine" },
      { href: "/study-corner/timer", label: "Focus Mode" },
    ],
  },
  {
    href: "/study-corner/world",
    label: "World",
    icon: Globe,
    children: [
      { href: "/study-corner/world", label: "World Hub" },
      { href: "/study-corner/books", label: "Books" },
      { href: "/study-corner/faculty", label: "Faculty" },
      { href: "/study-corner/mentors", label: "Mentors" },
      { href: "/study-corner/coaching", label: "Coaching" },
    ],
  },
  {
    href: "/study-corner/updates",
    label: "Exam Alerts",
    icon: BellRing,
    children: [
      { href: "/study-corner/updates", label: "Live Exam Alerts" },
      { href: "/study-corner/exam-guide", label: "Exam Guide" },
    ],
  },
  ...(ENABLE_STRIKE_AI
    ? [{ href: "/strike-ai", label: "Strike AI", tag: "AI", icon: Bot }]
    : []),
  {
    href: "/connect",
    label: "Connect",
    icon: MessageSquare,
    children: [
      { href: "/connect", label: "Direct Chats & Groups" },
      { href: "/practice", label: "Community & Peer Q&A" },
    ],
  },
  {
    href: "/settings",
    label: "Settings",
    icon: Settings,
    children: [
      { href: "/settings", label: "Profile & Academic" },
      { href: "/settings#stats", label: "Live Stats & Diamonds" },
      { href: "/settings#account", label: "Account Control" },
    ],
  },
  { href: "/about", label: "About Us", icon: Info },
];

export function NavDrawer({ open, onClose, profile }: NavDrawerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [unreadAlerts, setUnreadAlerts] = useState<number>(0);

  // Check unread exam alerts for live sidebar notification indicator
  useEffect(() => {
    let active = true;
    const checkUnread = async () => {
      try {
        const res = await fetch("/api/exam-updates");
        if (!res.ok) return;
        const data = (await res.json()) as { alertIds?: string[] };
        const ids = Array.isArray(data.alertIds) ? data.alertIds : [];
        const rawSeen = localStorage.getItem(SEEN_ALERTS_KEY);
        const seenSet = new Set<string>(rawSeen ? JSON.parse(rawSeen) : []);
        const count = ids.filter((id) => !seenSet.has(id)).length;
        if (active) setUnreadAlerts(count);
      } catch {
        // non-fatal
      }
    };

    void checkUnread();
    const onAlertsRead = () => setUnreadAlerts(0);
    window.addEventListener("VIRTUS:alerts-read", onAlertsRead);
    return () => {
      active = false;
      window.removeEventListener("VIRTUS:alerts-read", onAlertsRead);
    };
  }, [pathname]);

  const toggleExpand = (href: string) => {
    setExpanded((prev) => ({ ...prev, [href]: !prev[href] }));
  };

  const isItemActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.children && item.children.length > 0) {
      return item.children.some((c) => {
        const base = c.href.split("#")[0];
        return (
          pathname === base ||
          (base !== "/study-corner" && base !== "/home" && pathname.startsWith(base + "/"))
        );
      });
    }
    return item.href !== "/home" && item.href !== "/study-corner" && pathname.startsWith(item.href + "/");
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      onClose();
      router.replace("/auth");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.18, ease: "easeOut" }}
            className="fixed inset-y-0 left-0 z-50 flex w-[296px] max-w-[86vw] flex-col border-r border-white/10 bg-black/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
              <VajraLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:bg-zinc-900 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {profile && (
              <Link
                href="/settings"
                onClick={onClose}
                className="mx-3 mt-3 rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 flex items-center justify-between hover:border-cyan-400/50 transition"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {profile.full_name || profile.username}
                  </p>
                  <p className="text-[11px] font-mono text-cyan-400 truncate">
                    {profile.student_class === "Dropper"
                      ? "Dropper"
                      : `Class ${profile.student_class}`}{" "}
                    · {profile.stream || "PCM"}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-500 shrink-0" />
              </Link>
            )}

            <nav className="virtus-scroll flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const active = isItemActive(item);
                const isOpen = Boolean(expanded[item.href]);
                const showAlertBadge = item.href === "/study-corner/updates" && unreadAlerts > 0;

                return (
                  <div key={item.href} className="space-y-0.5">
                    <div
                      className={`flex items-center justify-between rounded-xl border transition ${
                        active
                          ? "border-cyan-400/40 bg-white/[0.06] text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)]"
                          : "border-transparent text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex flex-1 items-center gap-3 px-3 py-2.5 text-sm font-medium min-w-0"
                      >
                        <div className="relative shrink-0">
                          <Icon className={`h-4 w-4 ${active ? "text-cyan-400" : "text-zinc-400"}`} />
                          {showAlertBadge && (
                            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-black animate-pulse" />
                          )}
                        </div>
                        <span className="truncate">{item.label}</span>
                        {showAlertBadge ? (
                          <span className="ml-auto rounded-full border border-rose-500/40 bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                            {unreadAlerts > 9 ? "9+" : unreadAlerts}
                          </span>
                        ) : (
                          item.tag && (
                            <span className="ml-auto rounded-md border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-cyan-300">
                              {item.tag}
                            </span>
                          )
                        )}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(item.href)}
                          aria-label={`Toggle ${item.label} menu`}
                          className="mr-1.5 flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white transition"
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              isOpen ? "rotate-180 text-cyan-400" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {hasChildren && isOpen && (
                      <div className="ml-4 border-l border-white/10 pl-3 py-1 space-y-0.5">
                        {item.children!.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href + child.label}
                              href={child.href}
                              onClick={onClose}
                              className={`block rounded-lg px-2.5 py-1.5 text-xs transition ${
                                childActive
                                  ? "bg-white/10 text-cyan-300 font-semibold"
                                  : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="border-t border-white/10 p-3 space-y-2">
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition disabled:opacity-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                {loggingOut ? "Logging out..." : "Log Out"}
              </button>
              <p className="text-center text-[10px] text-zinc-500">
                Made in India <span className="text-pink-400">&hearts;</span>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
