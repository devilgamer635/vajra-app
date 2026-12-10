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
import { COACHING_INSTITUTES } from "@/config/institutes.config";
import { loadSocialState, saveSocialState } from "@/lib/vajra/socialStorage";

interface StatsSnapshot {
  levelName: string;
  streak: number;
  focusedMinutes: number;
  mocksGiven: number;
  chaptersMastered: number;
  pyqsSolved: number;
}

export default function SettingsPage() {
  const [vajraId, setVajraId] = useState("VJR-...");
  const [nameInput, setNameInput] = useState("");
  const [coachingInput, setCoachingInput] = useState("Other / Self-study");
  const [classInput, setClassInput] = useState("12th");
  const [avatarUrl, setAvatarUrl] = useState("");

  const [friends, setFriends] = useState<{ vajraId: string; name: string }[]>([]);
  const [incoming, setIncoming] = useState<{ id: string; sender_name: string; sender_vajra_id: string }[]>([]);
  const [groupsCount, setGroupsCount] = useState(1);
  const [friendIdInput, setFriendIdInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [statsSnap, setStatsSnap] = useState<StatsSnapshot | null>(null);

  const flash = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(""), 2400);
  };

  const loadAll = async () => {
    const local = loadSocialState("Student", "vajra");
    setAvatarUrl(local.avatarDataUrl || "");
    try {
      const rawSnap = localStorage.getItem("vajra_live_stats_snapshot");
      if (rawSnap) setStatsSnap(JSON.parse(rawSnap));
    } catch {
      // ignore
    }

    try {
      const res = await fetch("/api/social", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.me) {
        setVajraId(data.me.vajraId);
        setNameInput(data.me.name);
        setCoachingInput(data.me.coaching || "Other / Self-study");
        setClassInput(data.me.studentClass || "12th");
        if (data.me.avatar) setAvatarUrl(data.me.avatar);
      }
      if (Array.isArray(data.friends)) setFriends(data.friends);
      if (Array.isArray(data.pendingIncoming)) setIncoming(data.pendingIncoming);
      if (Array.isArray(data.groups)) setGroupsCount(Math.max(1, data.groups.length));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: nameInput.trim(),
          coachingInstitute: coachingInput,
          studentClass: classInput,
          avatarDataUrl: avatarUrl,
        }),
      });
      if (res.ok) {
        const local = loadSocialState(nameInput.trim() || "Student", "vajra");
        saveSocialState({
          ...local,
          displayName: nameInput.trim() || local.displayName,
          coachingName: coachingInput,
          studentClass: classInput,
          avatarDataUrl: avatarUrl,
        });
        flash("Profile updated");
      } else {
        const err = await res.json();
        flash(err.error || "Could not save");
      }
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        const dataUrl = reader.result;
        setAvatarUrl(dataUrl);
        await fetch("/api/profile/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: nameInput.trim(),
            coachingInstitute: coachingInput,
            studentClass: classInput,
            avatarDataUrl: dataUrl,
          }),
        });
        flash("Profile photo updated");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(vajraId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSendFriendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = friendIdInput.trim().toUpperCase();
    if (!clean) return;
    const res = await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send_request", targetVajraId: clean }),
    });
    const data = await res.json();
    flash(res.ok ? "Request sent to " + (data.targetName || clean) : data.error || "Failed");
    setFriendIdInput("");
    loadAll();
  };

  const handleRespond = async (requestId: string, decision: "accepted" | "declined") => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "respond_request", requestId, decision }),
    });
    flash(decision === "accepted" ? "Friend added!" : "Request declined");
    loadAll();
  };

  const handleRemoveFriend = async (friendVajraId: string) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "remove_friend", friendVajraId }),
    });
    flash("Friend removed");
    loadAll();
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
                Live performance stats, profile photo &amp; name, coaching institute, Unique Vajra ID &amp; friends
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

      {/* 1. STATS OVERVIEW */}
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
              {statsSnap?.focusedMinutes ?? 0} mins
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
              {friends.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <p className="text-[11px] text-slate-400">Groups Joined</p>
            <p className="mt-1 font-mono text-base font-bold text-violet-400">
              {groupsCount}
            </p>
          </div>
        </div>
      </section>

      {/* 2. PROFILE, COACHING DROPDOWN, CLASS & UNIQUE ID */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <User className="h-4 w-4 text-sky-400" /> Profile &amp; Academic Details
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-sky-400/40 bg-slate-900 flex items-center justify-center">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              <span className="font-display text-xl font-bold text-sky-400">
                {(nameInput || "S").slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-400/50 transition">
              <Camera className="h-3.5 w-3.5 text-sky-400" /> Update Profile Photo
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => setAvatarUrl("")}
                className="ml-2 text-xs text-slate-400 hover:text-red-300"
              >
                Remove
              </button>
            )}
            <p className="text-[11px] text-slate-500">Synced across your Vajra profile &amp; chats</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Display Name</label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Coaching Institute</label>
              <select
                value={coachingInput}
                onChange={(e) => setCoachingInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              >
                {COACHING_INSTITUTES.map((inst) => (
                  <option key={inst} value={inst}>
                    {inst}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Class / Batch</label>
              <select
                value={classInput}
                onChange={(e) => setClassInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="11th">Class 11th</option>
                <option value="12th">Class 12th</option>
                <option value="Dropper">Dropper Batch</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60 transition"
          >
            {saving ? "Saving..." : "Save Profile Changes"}
          </button>
        </form>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Your Unique Vajra ID
            </p>
            <p className="mt-0.5 font-mono text-base font-bold text-white">{vajraId}</p>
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

      {/* 3. FRIENDS & REQUESTS */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <Users className="h-4 w-4 text-emerald-400" /> Friends ({friends.length})
          </h2>
          <Link href="/connect" className="text-xs font-medium text-sky-400 hover:text-sky-300">
            Open Connect →
          </Link>
        </div>

        <form onSubmit={handleSendFriendRequest} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={friendIdInput}
            onChange={(e) => setFriendIdInput(e.target.value)}
            placeholder="Enter friend Vajra ID (e.g. VJR-470702)"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition"
          >
            <UserPlus className="h-3.5 w-3.5" /> Send Friend Request
          </button>
        </form>

        {incoming.length > 0 && (
          <div className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3">
            <p className="text-xs font-semibold text-amber-300">Incoming Friend Requests</p>
            {incoming.map((req) => (
              <div key={req.id} className="flex items-center justify-between gap-2 py-1">
                <div>
                  <p className="text-xs font-semibold text-white">{req.sender_name}</p>
                  <p className="text-[10px] font-mono text-slate-400">{req.sender_vajra_id}</p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleRespond(req.id, "accepted")}
                    className="rounded-lg bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRespond(req.id, "declined")}
                    className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {friends.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-800 py-6 text-center text-xs text-slate-400">
            No connected friends yet. Share your Unique ID (<span className="font-mono text-slate-300">{vajraId}</span>) or send a request above.
          </p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {friends.map((friend) => (
              <div key={friend.vajraId} className="flex items-center justify-between py-3 gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{friend.name}</p>
                  <p className="text-[11px] font-mono text-slate-400">{friend.vajraId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveFriend(friend.vajraId)}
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