"use client";
import { ENABLE_STRIKE_AI } from "@/lib/features";
// ===== [SECTION: LAYOUT / NavDrawer] =====

import React, { useState } from "react";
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
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { VajraLogo } from "@/components/ui/VajraLogo";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
import type { Profile } from "@/types/database.types";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
}

const NAV_ITEMS = [
  { href: "/home", label: "Home Dashboard", icon: Home },
  { href: "/pyq", label: "PYQ Arena", icon: BookOpen },
  { href: "/mock", label: "Mock Arena", icon: Swords },
  { href: "/study-corner", label: "Study Corner", tag: "New", icon: Library },
  ...(ENABLE_STRIKE_AI ? [{ href: "/strike-ai", label: "Strike AI", tag: "AI", icon: Bot },] : []),
  { href: "/connect", label: "Connect", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/about", label: "About Us", icon: Info },
];

export function NavDrawer({ open, onClose, profile }: NavDrawerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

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
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.18, ease: "easeOut" }}
            className="fixed inset-y-0 left-0 z-50 flex w-[288px] max-w-[85vw] flex-col border-r border-white/[0.08] bg-[#060A15]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3.5">
              <VajraLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {profile && (
              <Link
                href="/settings"
                onClick={onClose}
                className="mx-3 mt-3 rounded-xl border border-slate-800/90 bg-[#0D1424] px-3.5 py-2.5 flex items-center justify-between hover:border-sky-400/40 transition"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {profile.full_name || profile.username}
                  </p>
                  <p className="text-[11px] font-mono text-sky-400 truncate">
                    {profile.student_class === "Dropper"
                      ? "Dropper"
                      : `Class ${profile.student_class}`}{" "}
                    Â· {profile.stream || "PCM"}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
              </Link>
            )}

            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/home" && pathname.startsWith(item.href + "/"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={onClose}
                    className={
                      active
                        ? "flex items-center justify-between rounded-xl border border-sky-400/35 bg-sky-500/12 px-3 py-2.5 text-sm font-semibold text-white transition"
                        : "flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-900/90 hover:text-white transition"
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={
                          active
                            ? "h-4 w-4 text-sky-400"
                            : "h-4 w-4 text-slate-400"
                        }
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.tag && (
                      <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                        {item.tag}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-800/80 p-3 safe-bottom">
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 disabled:opacity-60 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                {loggingOut ? "Signing out..." : "Log Out"}
              </button>
              <p className="mt-2 text-center text-[10px] text-slate-500">
                Made in India
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====


