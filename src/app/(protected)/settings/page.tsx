// ===== [SECTION: APP / protected / settings / page] =====
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Gem,
  BarChart3,
  LogOut,
  AlertTriangle,
  Layers,
  Target,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { COACHING_INSTITUTES } from "@/config/institutes.config";
import {
  CLASS_OPTIONS,
  STREAM_OPTIONS,
  TARGET_EXAM_OPTIONS,
} from "@/config/academics.config";
import { computeRankTier } from "@/config/gems.config";
import { loadSocialState, saveSocialState } from "@/lib/vajra/socialStorage";
import { copyToClipboard } from "@/lib/vajra/copyToClipboard";
import type { Profile, UserStats } from "@/types/database.types";

function formatFocusedTime(totalMins: number): string {
  if (totalMins < 60) return `${totalMins}m`;
  const hrs = Math.floor(totalMins / 60);
  const rem = totalMins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

export default function SettingsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [vajraId, setVajraId] = useState("VJR-...");
  const [nameInput, setNameInput] = useState("");
  const [coachingInput, setCoachingInput] = useState("Other / Self-study");
  const [classInput, setClassInput] = useState("12th");
  const [streamInput, setStreamInput] = useState("PCM");
  const [targetExamsInput, setTargetExamsInput] = useState<string[]>(["JEE Main"]);
  const [avatarUrl, setAvatarUrl] = useState("");

  const [profileData, setProfileData] = useState<Profile | null>(null);
  const [statsData, setStatsData] = useState<UserStats | null>(null);

  const [friends, setFriends] = useState<{ vajraId: string; name: string }[]>([]);
  const [incoming, setIncoming] = useState<
    { id: string; sender_name: string; sender_vajra_id: string }[]
  >([]);
  const [groupsCount, setGroupsCount] = useState(1);
  const [friendIdInput, setFriendIdInput] = useState("");

  const [copiedId, setCopiedId] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [savedNotice, setSavedNotice] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  // Delete account modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const flash = useCallback((text: string, ok = true) => {
    setSavedNotice({ ok, text });
    setTimeout(() => setSavedNotice(null), 2800);
  }, []);

  const loadAll = useCallback(async () => {
    const local = loadSocialState("Student", "VIRTUS");
    if (local.avatarDataUrl) setAvatarUrl(local.avatarDataUrl);

    try {
      const [meRes, socialRes] = await Promise.all([
        fetch("/api/profile/me", { cache: "no-store" }),
        fetch("/api/social", { cache: "no-store" }),
      ]);

      if (meRes.ok) {
        const meJson = await meRes.json();
        const p = meJson.profile as Profile | undefined;
        if (p) {
          setProfileData(p);
          setVajraId(p.user_code || "VJR-...");
          setNameInput(p.full_name || p.username || "");
          setCoachingInput(p.coaching_institute || "Other / Self-study");
          setClassInput(p.student_class || "12th");
          setStreamInput(p.stream || "PCM");
          setTargetExamsInput(
            Array.isArray(p.target_exams) && p.target_exams.length > 0
              ? p.target_exams
              : ["JEE Main"]
          );
        }
        if (meJson.stats) setStatsData(meJson.stats as UserStats);
        if (meJson.avatarUrl) setAvatarUrl(meJson.avatarUrl);
        if (meJson.email) setEmail(meJson.email);
      }

      if (socialRes.ok) {
        const sData = await socialRes.json();
        if (sData.me?.vajraId && vajraId === "VJR-...") {
          setVajraId(sData.me.vajraId);
        }
        if (Array.isArray(sData.friends)) setFriends(sData.friends);
        if (Array.isArray(sData.pendingIncoming)) setIncoming(sData.pendingIncoming);
        if (Array.isArray(sData.groups)) {
          setGroupsCount(Math.max(1, sData.groups.length));
        }
      }
    } catch {
      // keep fallback state
    } finally {
      setLoading(false);
    }
  }, [vajraId]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const toggleTargetExam = (exam: string) => {
    setTargetExamsInput((prev) => {
      if (prev.includes(exam)) {
        if (prev.length === 1) {
          flash("Select at least one target exam", false);
          return prev;
        }
        return prev.filter((item) => item !== exam);
      }
      return [...prev, exam];
    });
  };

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
          stream: streamInput,
          targetExams: targetExamsInput,
          avatarDataUrl: avatarUrl,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        if (json.profile) setProfileData(json.profile as Profile);
        const local = loadSocialState(nameInput.trim() || "Student", "VIRTUS");
        saveSocialState({
          ...local,
          displayName: nameInput.trim() || local.displayName,
          coachingName: coachingInput,
          studentClass: classInput,
          avatarDataUrl: avatarUrl,
        });
        flash("Profile & academic settings saved");
        router.refresh();
      } else {
        flash(json.error || "Could not save profile", false);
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
        const res = await fetch("/api/profile/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: nameInput.trim(),
            coachingInstitute: coachingInput,
            studentClass: classInput,
            stream: streamInput,
            targetExams: targetExamsInput,
            avatarDataUrl: dataUrl,
          }),
        });
        flash(res.ok ? "Profile photo updated" : "Could not update photo", res.ok);
        if (res.ok) router.refresh();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyId = async (mode: "id" | "ref") => {
    const ok = await copyToClipboard(vajraId);
    if (mode === "id") {
      setCopiedId(ok);
      setTimeout(() => setCopiedId(false), 1800);
      flash(ok ? "Unique VIRTUS ID copied" : "Could not copy ID", ok);
    } else {
      setCopiedRef(ok);
      setTimeout(() => setCopiedRef(false), 1800);
      flash(ok ? "Referral ID copied â€” share with friends!" : "Could not copy ID", ok);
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
    const data = await res.json().catch(() => ({}));
    flash(
      res.ok ? `Request sent to ${data.targetName || clean}` : data.error || "Failed",
      res.ok
    );
    setFriendIdInput("");
    void loadAll();
  };

  const handleRespond = async (
    requestId: string,
    decision: "accepted" | "declined"
  ) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "respond_request", requestId, decision }),
    });
    flash(decision === "accepted" ? "Friend added!" : "Request declined");
    void loadAll();
  };

  const handleRemoveFriend = async (friendVajraId: string) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "remove_friend", friendVajraId }),
    });
    flash("Friend removed");
    void loadAll();
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.replace("/auth");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deleting) return;
    if (deleteConfirmText.trim() !== "DELETE") {
      setDeleteError('Type "DELETE" in all caps to confirm.');
      return;
    }

    setDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch("/api/profile/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmText: "DELETE" }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setDeleteError(json.error || "Failed to delete account.");
        setDeleting(false);
        return;
      }

      try {
        localStorage.removeItem("vajra_live_stats_snapshot");
      } catch {
        // ignore
      }
      window.location.href = "/auth";
    } catch {
      setDeleteError("Network error while deleting account. Please try again.");
      setDeleting(false);
    }
  };

  const accuracyPct =
    statsData && statsData.total_attempted > 0
      ? Math.round((statsData.total_correct / statsData.total_attempted) * 100)
      : 0;
  const diamondsCount = profileData?.vajra_gems_balance ?? 0;
  const rank = computeRankTier(
    profileData?.lifetime_gems ?? diamondsCount,
    accuracyPct
  );

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-14 pt-1">
      {/* HEADER */}
      <div className="border-b border-slate-800 pb-4 space-y-2.5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                Settings &amp; Profile
              </h1>
              <p className="text-xs text-slate-400">
                Academic setup, live stats, Unique VIRTUS ID, Refer &amp; Earn, and account control
              </p>
            </div>
          </div>

          {savedNotice && (
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                savedNotice.ok
                  ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                  : "bg-red-500/15 border-red-400/30 text-red-300"
              }`}
            >
              {savedNotice.text}
            </span>
          )}
        </div>
      </div>

      {/* 1. LIVE STATS OVERVIEW */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <BarChart3 className="h-4 w-4 text-cyan-400" /> Your VIRTUS Stats
          </h2>
          {email && (
            <span className="text-[11px] text-slate-400 truncate max-w-[200px]">
              {email}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">VIRTUS Level</p>
            <p
              className="mt-0.5 font-display text-sm sm:text-base font-bold"
              style={{ color: rank.current.color }}
            >
              {loading ? "..." : rank.current.name}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Current Streak</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-amber-400">
              {profileData?.daily_streak ?? 0}d
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Time Focused</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-sky-400">
              {formatFocusedTime(statsData?.time_spent_minutes ?? 0)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Diamonds</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-cyan-300">
              {diamondsCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Mocks Given</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-indigo-400">
              {statsData?.tests_given ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">PYQs Solved</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-emerald-400">
              {statsData?.total_correct ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Friends</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-pink-400">
              {friends.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Groups</p>
            <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-violet-400">
              {groupsCount}
            </p>
          </div>
        </div>
      </section>

      {/* 2. PROFILE & ACADEMIC SETUP (CLASS, SINGLE STREAM, MULTI TARGET EXAMS) */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <User className="h-4 w-4 text-sky-400" /> Profile &amp; Academic Details
          </h2>
          <span className="text-[11px] text-slate-400">
            Displayed read-only on Home Dashboard
          </span>
        </div>

        {/* Avatar */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-sky-400/40 bg-slate-900 flex items-center justify-center">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-display text-xl font-bold text-sky-400">
                {(nameInput || "S").slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-400/50 transition">
              <Camera className="h-3.5 w-3.5 text-sky-400" /> Update Profile Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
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
            <p className="text-[11px] text-slate-500">
              Synced across your VIRTUS profile &amp; chats
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          {/* Row 1: Name, Coaching, Class */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                Coaching Institute
              </label>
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
              <label className="block text-[11px] text-slate-400 mb-1">
                Class / Batch
              </label>
              <select
                value={classInput}
                onChange={(e) => setClassInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              >
                {CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls === "Dropper" ? "Dropper Batch" : `Class ${cls}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Stream (Single Select Only) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                <Layers className="h-3.5 w-3.5 text-cyan-400" /> Stream
              </label>
              <span className="text-[10px] text-slate-500">Single selection</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {STREAM_OPTIONS.map((stream) => {
                const selected = streamInput === stream;
                return (
                  <button
                    key={stream}
                    type="button"
                    onClick={() => setStreamInput(stream)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                      selected
                        ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_14px_-4px_rgba(34,211,238,0.45)]"
                        : "border-slate-800 bg-slate-950/80 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    {stream}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 3: Targeted Exams (Multi-Select) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                <Target className="h-3.5 w-3.5 text-sky-400" /> Targeted Exams
              </label>
              <span className="text-[10px] text-slate-500">
                Select one or more ({targetExamsInput.length} selected)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TARGET_EXAM_OPTIONS.map((exam) => {
                const selected = targetExamsInput.includes(exam);
                return (
                  <button
                    key={exam}
                    type="button"
                    onClick={() => toggleTargetExam(exam)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                      selected
                        ? "border-sky-400/60 bg-sky-500/20 text-sky-200 shadow-[0_0_14px_-4px_rgba(56,189,248,0.4)]"
                        : "border-slate-800 bg-slate-950/80 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3 text-sky-300" />}
                    {exam}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60 active:scale-[0.98] transition"
            >
              {saving ? "Saving..." : "Save Profile Changes"}
            </button>
          </div>
        </form>

        {/* Unique VIRTUS ID */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Your Unique VIRTUS ID
            </p>
            <p className="mt-0.5 font-mono text-base font-bold text-white">
              {vajraId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyId("id")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-400/50 transition"
          >
            {copiedId ? (
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedId ? "Copied" : "Copy ID"}
          </button>
        </div>
      </section>

      {/* 3. REFER & EARN DIAMONDS */}
      <section className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#0F1B33] via-[#0D1424] to-[#0A101D] p-4 sm:p-5 shadow-[0_0_28px_-10px_rgba(34,211,238,0.22)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <Gem className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Refer &amp; Earn Diamonds
              </h2>
              <p className="text-xs text-slate-400">
                Invite study peers using your VIRTUS ID to connect and earn bonus Diamonds
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
            +25 Diamonds / Peer
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Your Referral / VIRTUS ID
            </p>
            <p className="font-mono text-sm font-bold text-cyan-300">{vajraId}</p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyId("ref")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
          >
            {copiedRef ? (
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedRef ? "Copied" : "Copy Referral ID"}
          </button>
        </div>
      </section>

      {/* 4. FRIENDS & REQUESTS */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <Users className="h-4 w-4 text-emerald-400" /> Friends ({friends.length})
          </h2>
          <Link
            href="/connect"
            className="text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            Open Connect â†’
          </Link>
        </div>

        <form
          onSubmit={handleSendFriendRequest}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={friendIdInput}
            onChange={(e) => setFriendIdInput(e.target.value)}
            placeholder="Enter friend VIRTUS ID (e.g. VJR-470702)"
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
            <p className="text-xs font-semibold text-amber-300">
              Incoming Friend Requests
            </p>
            {incoming.map((req) => (
              <div
                key={req.id}
                className="flex items-center justify-between gap-2 py-1"
              >
                <div>
                  <p className="text-xs font-semibold text-white">
                    {req.sender_name}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400">
                    {req.sender_vajra_id}
                  </p>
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
          <p className="rounded-xl border border-dashed border-slate-800 py-5 text-center text-xs text-slate-400">
            No connected friends yet. Share your Unique ID (
            <span className="font-mono text-slate-300">{vajraId}</span>) or send a
            request above.
          </p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {friends.map((friend) => (
              <div
                key={friend.vajraId}
                className="flex items-center justify-between py-2.5 gap-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {friend.name}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    {friend.vajraId}
                  </p>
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

      {/* 5. ACCOUNT SESSION & DANGER ZONE */}
      <section className="rounded-2xl border border-red-500/25 bg-[#0D1424] p-4 sm:p-5 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <AlertTriangle className="h-4 w-4 text-red-400" /> Account &amp; Session
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Log Out */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div>
              <p className="text-xs font-semibold text-white">Log Out</p>
              <p className="text-[11px] text-slate-400">
                Sign out safely on this device
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white disabled:opacity-60 transition shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
              {loggingOut ? "Signing out..." : "Log Out"}
            </button>
          </div>

          {/* Delete Account */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/25 bg-red-500/5 p-3.5">
            <div>
              <p className="text-xs font-semibold text-red-300">
                Delete Account &amp; Data
              </p>
              <p className="text-[11px] text-slate-400">
                Permanently erase profile, mocks &amp; stats
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDeleteConfirmText("");
                setDeleteError("");
                setShowDeleteModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/25 transition shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
        </div>
      </section>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/35 bg-[#0B1120] p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-500/35 bg-red-500/15 text-red-400">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Delete Account Permanently?
                  </h3>
                  <p className="text-xs text-slate-400">
                    This action cannot be undone.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              All of your VIRTUS data â€” including solved PYQs, bookmarks, mock
              history, Diamonds, streak, and profile â€” will be permanently
              deleted. Type{" "}
              <span className="font-mono font-bold text-red-300">DELETE</span>{" "}
              below to confirm.
            </p>

            <form onSubmit={handleDeleteAccount} className="space-y-3">
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Type DELETE to confirm"
                autoComplete="off"
                className="w-full rounded-xl border border-red-500/35 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-red-400 focus:outline-none"
              />

              {deleteError && (
                <p className="text-xs font-medium text-red-300">{deleteError}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleting}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={deleting || deleteConfirmText.trim() !== "DELETE"}
                  className="rounded-xl bg-red-500 px-4 py-2 text-xs font-semibold text-white hover:bg-red-400 disabled:opacity-45 transition"
                >
                  {deleting ? "Deleting..." : "Permanently Delete Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====

