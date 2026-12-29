// ===== [SECTION: LAYOUT / AppShell] =====
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TopBar } from "./TopBar";
import { NavDrawer } from "./NavDrawer";
import { GemBurstOverlay, emitGemCredit } from "./GemBurstOverlay";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { TopProgressBar } from "@/components/ui/TopProgressBar";
import { AppTourModal } from "@/components/tour/AppTourModal";
import type { Profile } from "@/types/database.types";

interface AppShellProps {
  profile: Profile | null;
  children: React.ReactNode;
}

export function AppShell({ profile, children }: AppShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isLiveMockTest = /^\/mock\/[^/]+$/.test(pathname);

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
    <div className="min-h-[100dvh] flex flex-col overflow-x-clip">
      <Suspense fallback={null}>
        <TopProgressBar />
      </Suspense>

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
      <AppTourModal />

      <main className="flex-1 w-full mx-auto max-w-7xl px-3 sm:px-6 py-5 sm:py-7 safe-bottom">
        {children}
      </main>
    </div>
  );
}
// ===== [END SECTION] =====
