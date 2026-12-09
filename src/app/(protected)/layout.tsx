// ===== [SECTION: APP / protected_layout] =====
import React from "react";
import { redirect } from "next/navigation";
import { getCachedUserAndProfile } from "@/lib/auth/session";
import { AppShell } from "@/components/layout/AppShell";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile } = await getCachedUserAndProfile();

  if (!user) {
    redirect("/auth");
  }

  return <AppShell profile={profile}>{children}</AppShell>;
}
// ===== [END SECTION] =====