// ===== [SECTION: LAYOUT / AppShell] =====
"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TopBar } from "./TopBar";
import { NavDrawer } from "./NavDrawer";
import { GemBurstOverlay, emitGemCredit } from "./GemBurstOverlay";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import type { Profile } from "@/types/database.types";

interface AppShellProps {
  profile: Profile | null;
  children: React.ReactNode;
}

export function AppShell({ profile, children }: AppShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Hide navigation drawer trigger during live Mock Test so student cannot exit accidentally
  const isLiveMockTest = /^\/mock\/[^/]+$/.test(pathname);

  // Award active study gems every 10 minutes (server-capped)
  useEffect(() => {
    if (!profile) return;
    const timer = setInterval(async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/gems/credit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "study_time_10m" }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.awarded > 0) emitGemCredit(data);
        }
      } catch {
        // Silent retry next interval
      }
    }, 10 * 60 * 1000);

    return () => clearInterval(timer);
  }, [profile]);

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        initialGems={profile?.vajra_gems_balance ?? 0}
        onOpenDrawer={() => {
          if (!isLiveMockTest) setDrawerOpen(true);
        }}
        onOpenSearch={() => {
          if (!isLiveMockTest) setSearchOpen(true);
        }}
      />

      {!isLiveMockTest && (
        <>
          <NavDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            profile={profile}
          />
          <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
      )}

      <GemBurstOverlay />

      <main className="flex-1 w-full mx-auto max-w-7xl px-3 sm:px-6 py-5 sm:py-7">
        {children}
      </main>
    </div>
  );
}
// ===== [END SECTION] =====