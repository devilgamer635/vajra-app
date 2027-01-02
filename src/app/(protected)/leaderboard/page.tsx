"use client";

import React from "react";
import { LiveLeaderboardView } from "@/components/leaderboard/LiveLeaderboardView";

export default function GlobalLeaderboardPage() {
  return <LiveLeaderboardView backHref="/home" backLabel="Back to Dashboard" />;
}
