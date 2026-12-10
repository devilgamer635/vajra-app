// ===== [SECTION: APP / protected / settings / page] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  User,
  Camera,
  Copy,
  Check,
  UserPlus,
  Trash2,
  Users,
  ShieldCheck,
  BarChart3,
} from "lucide-react";
import {
  loadSocialState,
  saveSocialState,
  type LocalUserPrefs,
} from "@/lib/vajra/socialStorage";

interface StatsSnapshot {
  displayName: string;
  coachingLabel: string;
  classLabel: string;
  levelName: string;
  streak: number;
  longestStreak: number;
  focusedMinutes: number;
  mocksGiven: number;
  chaptersMastered: number;
  pyqsSolved: number;
  accuracyPct: number;
  diamonds: number;
  friendsKnown: number;
  groupsJoined: number;
}

export default function SettingsPage() {
  const [state, setState] = useState<LocalUserPrefs>(() => loadSocialState("Student", "vajra"));
  const [nameInput, setNameInput] = useState("");
  const [coachingInput, setCoachingInput] = useState("");
  const [classInput, setClassInput] = useState("12th");
  const [friendIdInput, setFriendIdInput] = useState("");
  const [friendNameInput, setFriendNameInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [statsSnap, setStatsSnap] = useState<StatsSnapshot | null>(null);

  useEffect(() => {
    const loaded = loadSocialState("Student", "vajra");
    setState(loaded);
    setNameInput(loaded.displayName);
    setCoachingInput(loaded.coachingName || "");
    setClassInput(loaded.studentClass || "12th");

    try {
      const rawSnap = localStorage.getItem("vajra_live_stats_snapshot");
      if (rawSnap) setStatsSnap(JSON.parse(rawSnap));
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: LocalUserPrefs, notice?: string) => {
    setState(next);
    saveSocialState(next);
    if (notice) {
      setSavedNotice(notice);
      setTimeout(() => setSavedNotice(""), 2200);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    persist(
      {
        ...state,
        displayName: nameInput.trim() || state.displayName,
        coachingName: coachingInput.trim(),
        studentClass: classInput,
      },
      "Profile details saved"
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        persist({ ...state, avatarDataUrl: reader.result }, "Profile photo updated");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(state.vajraId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedId = friendIdInput.trim().toUpperCase();
    const cleanedName = friendNameInput.trim() || cleanedId;
    if (!cleanedId) return;
    if (state.friends.some((f) => f.vajraId === cleanedId)) {
      setSavedNotice("Already in your friends list");
      setTimeout(() => setSavedNotice(""), 2000);
      return;
    }
    const nextFriend = {
      id: "fr_" + Date.now(),
      vajraId: cleanedId,
      name: cleanedName,
      addedAt: new Date().toLocaleDateString(),
    };
    persist({ ...state, friends: [nextFriend, ...state.friends] }, "Friend added");
    setFriendIdInput("");
    setFriendNameInput("");
  };

  const handleRemoveFriend = (id: string) => {
    persist(
      { ...state, friends: state.friends.filter((f) => f.id !== id) },
      "Friend removed"
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Settings &amp; Profile</h1>
              <p className="text-xs text-slate-400">
                Your live stats, profile details, Unique Vajra ID &amp; friends list
              </p>
            </div>
          </div>
          {savedNotice && (
            <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
              {savedNotice}
            </span>
          )}
        </div>
      </div>

      {/* 1. STUDENT STATS SUMMARY INSIDE SETTINGS */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <BarChart3 className="h-4 w-4 text-cyan-400" /> Your Vajra Stats Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Vajra Level</p>
            <p className="mt-1 font-display text-base font-bold text-cyan-300">
              {statsSnap?.levelName ?? "Quartz"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Current Streak</p>
            <p className="mt-1 font-mono text-base font-bold text-amber-400">
              {statsSnap?.streak ?? 0} days
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Time Focused</p>
            <p className="mt-1 font-mono text-base font-bold text-sky-400">
              {(statsSnap?.focusedMinutes ?? 0) + (state.extraFocusMinutes ?? 0)} mins
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Mocks Given</p>
            <p className="mt-1 font-mono text-base font-bold text-indigo-400">
              {statsSnap?.mocksGiven ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Chapter Progress</p>
            <p className="mt-1 font-mono text-base font-bold text-emerald-400">
              {statsSnap?.chaptersMastered ?? 0} / 87
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">PYQs Solved</p>
            <p className="mt-1 font-mono text-base font-bold text-white">
              {statsSnap?.pyqsSolved ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Friends Known</p>
            <p className="mt-1 font-mono text-base font-bold text-pink-400">
              {state.friends.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Groups Joined</p>
            <p className="mt-1 font-mono text-base font-bold text-violet-400">
              {state.groups.length}
            </p>
          </div>
        </div>
      </section>

      {/* 2. PROFILE, COACHING, CLASS & UNIQUE ID */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <User className="h-4 w-4 text-sky-400" /> Profile &amp; Academic Details
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-16 w-16 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 flex items-center justify-center">
            {state.avatarDataUrl ? (
              <img
                src={state.avatarDataUrl}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-display text-xl font-bold text-sky-400">
                {(state.displayName || "S").slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-400/50 transition">
              <Camera className="h-3.5 w-3.5 text-sky-400" /> Change Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            {state.avatarDataUrl && (
              <button
                type="button"
                onClick={() => persist({ ...state, avatarDataUrl: "" }, "Photo removed")}
                className="ml-2 text-xs text-slate-400 hover:text-red-300"
              >
                Remove
              </button>
            )}
            <p className="text-[11px] text-slate-500">Shown on your profile and Connect chats</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Display name"
              className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
            <input
              type="text"
              value={coachingInput}
              onChange={(e) => setCoachingInput(e.target.value)}
              placeholder="Coaching Institute (e.g., Allen, Resonance, Self-Study)"
              className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
            <select
              value={classInput}
              onChange={(e) => setClassInput(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="11th">Class 11th</option>
              <option value="12th">Class 12th</option>
              <option value="Dropper">Dropper Batch</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            Save Profile Changes
          </button>
        </form>

        {/* Unique Vajra ID */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Your Unique Vajra ID
            </p>
            <p className="mt-0.5 font-mono text-base font-bold text-white">{state.vajraId}</p>
          </div>
          <button
            type="button"
            onClick={handleCopyId}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-400/50 transition"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy ID"}
          </button>
        </div>
      </section>

      {/* 3. FRIENDS MANAGEMENT */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <Users className="h-4 w-4 text-emerald-400" /> Friends ({state.friends.length})
          </h2>
          <Link href="/connect" className="text-xs font-medium text-sky-400 hover:text-sky-300">
            Open Connect →
          </Link>
        </div>

        <form onSubmit={handleAddFriend} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            value={friendIdInput}
            onChange={(e) => setFriendIdInput(e.target.value)}
            placeholder="Friend's Vajra ID (e.g. VJR-482910)"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
          <input
            type="text"
            value={friendNameInput}
            onChange={(e) => setFriendNameInput(e.target.value)}
            placeholder="Friend's Name"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition"
          >
            <UserPlus className="h-3.5 w-3.5" /> Add Friend
          </button>
        </form>

        {state.friends.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-800 py-6 text-center text-xs text-slate-400">
            No friends added yet. Share your Unique ID (<span className="font-mono text-slate-300">{state.vajraId}</span>) or enter a friend&apos;s ID above.
          </p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {state.friends.map((friend) => (
              <div
                key={friend.id}
                className="flex items-center justify-between py-3 gap-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{friend.name}</p>
                  <p className="text-[11px] font-mono text-slate-400">{friend.vajraId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveFriend(friend.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800 px-2.5 py-1.5 text-xs text-slate-400 hover:border-red-500/40 hover:text-red-300 transition"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
