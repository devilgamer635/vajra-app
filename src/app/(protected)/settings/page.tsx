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
} from "lucide-react";
import {
  loadSocialState,
  saveSocialState,
  type LocalUserPrefs,
} from "@/lib/vajra/socialStorage";

export default function SettingsPage() {
  const [state, setState] = useState<LocalUserPrefs>(() => loadSocialState("Student", "vajra"));
  const [nameInput, setNameInput] = useState("");
  const [friendIdInput, setFriendIdInput] = useState("");
  const [friendNameInput, setFriendNameInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    const loaded = loadSocialState("Student", "vajra");
    setState(loaded);
    setNameInput(loaded.displayName);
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
    if (!nameInput.trim()) return;
    persist({ ...state, displayName: nameInput.trim() }, "Profile saved");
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
      // ignore clipboard errors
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
    <div className="mx-auto max-w-3xl space-y-6 pb-12 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Settings</h1>
              <p className="text-xs text-slate-400">
                Manage your profile, Unique Vajra ID, and friends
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

      {/* 1. PROFILE & PHOTO */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <User className="h-4 w-4 text-sky-400" /> Profile &amp; Identity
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
            <p className="text-[11px] text-slate-500">Shown in your profile and Connect rooms</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your display name"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            Save Name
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

      {/* 2. FRIENDS MANAGEMENT */}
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
