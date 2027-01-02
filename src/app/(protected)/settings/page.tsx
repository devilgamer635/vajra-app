/* eslint-disable @next/next/no-img-element */

"use client";
import { AppearanceSoundCard } from "@/components/settings/AppearanceSoundCard";
import { StoreCosmeticsCard } from "@/components/settings/StoreCosmeticsCard";
import { VirtusTelemetryPanel } from "@/components/telemetry/VirtusTelemetryPanel";
// ===== [SECTION: APP / protected / settings / page] =====


import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Flame,
  Gem,
  Layers,
  LogOut,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  User,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { COACHING_INSTITUTES } from "@/config/institutes.config";
import {
  CLASS_OPTIONS,
  STREAM_OPTIONS,
  TARGET_EXAM_OPTIONS,
} from "@/config/academics.config";
import { RANK_TIERS, computeRankTier } from "@/config/gems.config";
import { loadSocialState, saveSocialState } from "@/lib/vajra/socialStorage";
import { copyToClipboard } from "@/lib/vajra/copyToClipboard";
import { ReferAndEarnCard } from "@/components/settings/ReferAndEarnCard";
import type { Profile, UserStats } from "@/types/database.types";

function formatFocusedTime(totalMins: number): string {
  if (totalMins < 60) return `${totalMins}m`;
  const hrs = Math.floor(totalMins / 60);
  const rem = totalMins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

function getInstituteLabel(
  entry: string | { name?: string; label?: string }
): string {
  if (typeof entry === "string") return entry;
  return entry.name || entry.label || "";
}

function resizeImageToDataUrl(file: File, maxDim = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Invalid image data."));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const LOCAL_CACHE_KEYS = [
  "vajra_live_stats_snapshot",
  "vajra_tough_qs_local_fallback_v1",
  "vajra_network_liked_posts_v1",
  "vajra_network_bookmarks_v1",
  "virtus_predictor_scenarios_v1",
];

export default function SettingsPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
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
  const [friendBusy, setFriendBusy] = useState(false);

  const [copiedId, setCopiedId] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [savedNotice, setSavedNotice] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  // Cache clear feedback
  const [confirmClearCache, setConfirmClearCache] = useState(false);

  // Delete account modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const flash = useCallback((text: string, ok = true) => {
    setSavedNotice({ ok, text });
    window.setTimeout(() => {
      setSavedNotice((prev) => (prev?.text === text ? null : prev));
    }, 3000);
  }, []);

  const loadAll = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    const local = loadSocialState("Student", "VAJRA");
    if (local.avatarDataUrl) setAvatarUrl(local.avatarDataUrl);

    try {
      const [meRes, socialRes] = await Promise.all([
        fetch("/api/profile/me", { cache: "no-store" }),
        fetch("/api/social", { cache: "no-store" }),
      ]);

      let resolvedCode = "";
      if (meRes.ok) {
        const meJson = await meRes.json();
        const p = meJson.profile as Profile | undefined;
        if (p) {
          setProfileData(p);
          resolvedCode = p.user_code || "";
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
        if (sData.me?.vajraId && !resolvedCode) {
          setVajraId(sData.me.vajraId);
        }
        if (Array.isArray(sData.friends)) setFriends(sData.friends);
        if (Array.isArray(sData.pendingIncoming)) setIncoming(sData.pendingIncoming);
        if (Array.isArray(sData.groups)) {
          setGroupsCount(Math.max(1, sData.groups.length));
        }
      }
    } catch {
      // Keep fallback local state on transient network errors
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadAll(false);
  }, [loadAll]);

  const instituteNames = useMemo(() => {
    const raw = COACHING_INSTITUTES as ReadonlyArray<
      string | { name?: string; label?: string }
    >;
    const names = raw.map(getInstituteLabel).filter(Boolean);
    if (!names.includes(coachingInput) && coachingInput) {
      return [coachingInput, ...names];
    }
    return names;
  }, [coachingInput]);

  const isDirty = useMemo(() => {
    if (!profileData) return false;
    const savedName = profileData.full_name || profileData.username || "";
    const savedCoaching = profileData.coaching_institute || "Other / Self-study";
    const savedClass = profileData.student_class || "12th";
    const savedStream = profileData.stream || "PCM";
    const savedExams =
      Array.isArray(profileData.target_exams) && profileData.target_exams.length > 0
        ? [...profileData.target_exams].sort().join("|")
        : "JEE Main";
    const currentExams = [...targetExamsInput].sort().join("|");
    return (
      nameInput.trim() !== savedName.trim() ||
      coachingInput !== savedCoaching ||
      classInput !== savedClass ||
      streamInput !== savedStream ||
      currentExams !== savedExams
    );
  }, [profileData, nameInput, coachingInput, classInput, streamInput, targetExamsInput]);

  const toggleTargetExam = (exam: string) => {
    setTargetExamsInput((prev) => {
      if (prev.includes(exam)) {
        if (prev.length === 1) {
          flash("Select at least one target exam.", false);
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
    if (nameInput.trim().length > 0 && nameInput.trim().length < 2) {
      flash("Display name must be at least 2 characters.", false);
      return;
    }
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
        const local = loadSocialState(nameInput.trim() || "Student", "VAJRA");
        saveSocialState({
          ...local,
          displayName: nameInput.trim() || local.displayName,
          coachingName: coachingInput,
          studentClass: classInput,
          avatarDataUrl: avatarUrl,
        });
        window.dispatchEvent(new Event("vajra-profile-updated"));
        flash("Profile & academic settings saved.");
        router.refresh();
      } else {
        flash(json.error || "Could not save profile.", false);
      }
    } catch {
      flash("Network error while saving profile.", false);
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || uploadingPhoto) return;
    if (!file.type.startsWith("image/")) {
      flash("Please select a valid image file (PNG, JPG, or WebP).", false);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      flash("Please choose an image smaller than 5 MB.", false);
      return;
    }

    setUploadingPhoto(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file, 256);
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
      if (res.ok) {
        const local = loadSocialState(nameInput.trim() || "Student", "VAJRA");
        saveSocialState({ ...local, avatarDataUrl: dataUrl });
        window.dispatchEvent(new Event("vajra-profile-updated"));
        flash("Profile photo updated.");
        router.refresh();
      } else {
        flash("Could not save profile photo.", false);
      }
    } catch (err) {
      flash((err as Error).message || "Could not process image.", false);
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemovePhoto = async () => {
    setAvatarUrl("");
    try {
      await fetch("/api/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: nameInput.trim(),
          coachingInstitute: coachingInput,
          studentClass: classInput,
          stream: streamInput,
          targetExams: targetExamsInput,
          avatarDataUrl: "",
        }),
      });
      const local = loadSocialState(nameInput.trim() || "Student", "VAJRA");
      saveSocialState({ ...local, avatarDataUrl: "" });
      flash("Profile photo cleared.");
      router.refresh();
    } catch {
      flash("Could not clear photo remotely.", false);
    }
  };

  const handleCopyId = async (mode: "id" | "ref") => {
    const ok = await copyToClipboard(vajraId);
    if (mode === "id") {
      setCopiedId(ok);
      window.setTimeout(() => setCopiedId(false), 1800);
      flash(ok ? "Unique VAJRA ID copied." : "Could not copy ID.", ok);
    } else {
      setCopiedRef(ok);
      window.setTimeout(() => setCopiedRef(false), 1800);
      flash(ok ? "Referral ID copied \u2014 share with friends!" : "Could not copy ID.", ok);
    }
  };

  const handleSendFriendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = friendIdInput.trim().toUpperCase();
    if (!clean || friendBusy) return;
    setFriendBusy(true);
    try {
      const res = await fetch("/api/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send_request", targetVajraId: clean }),
      });
      const data = await res.json().catch(() => ({}));
      flash(
        res.ok ? `Request sent to ${data.targetName || clean}.` : data.error || "Failed to send request.",
        res.ok
      );
      if (res.ok) setFriendIdInput("");
      await loadAll(false);
    } finally {
      setFriendBusy(false);
    }
  };

  const handleRespond = async (
    requestId: string,
    decision: "accepted" | "declined"
  ) => {
    if (friendBusy) return;
    setFriendBusy(true);
    try {
      const res = await fetch("/api/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "respond_request", requestId, decision }),
      });
      flash(
        res.ok
          ? decision === "accepted"
            ? "Friend added to your network."
            : "Request declined."
          : "Could not update request.",
        res.ok
      );
      await loadAll(false);
    } finally {
      setFriendBusy(false);
    }
  };

  const handleRemoveFriend = async (friendVajraId: string) => {
    if (friendBusy) return;
    setFriendBusy(true);
    try {
      const res = await fetch("/api/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "remove_friend", friendVajraId }),
      });
      flash(res.ok ? "Friend removed." : "Could not remove friend.", res.ok);
      await loadAll(false);
    } finally {
      setFriendBusy(false);
    }
  };

  const handleExportSnapshot = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: "VAJRA",
      virtusId: vajraId,
      profile: {
        fullName: nameInput.trim(),
        class: classInput,
        stream: streamInput,
        coaching: coachingInput,
        targetExams: targetExamsInput,
        diamondsBalance: profileData?.vajra_gems_balance ?? 0,
        lifetimeGems: profileData?.lifetime_gems ?? 0,
        dailyStreak: profileData?.daily_streak ?? 0,
        longestStreak: profileData?.longest_streak ?? 0,
      },
      stats: statsData,
      friendsCount: friends.length,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `virtus-profile-${(vajraId || "snapshot").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash("Profile snapshot downloaded.");
  };

  const handleClearLocalCache = () => {
    try {
      for (const key of LOCAL_CACHE_KEYS) {
        localStorage.removeItem(key);
      }
      setConfirmClearCache(false);
      flash("Browser cache cleared (cloud account unaffected).");
    } catch {
      flash("Could not clear browser cache.", false);
    }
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
        for (const key of LOCAL_CACHE_KEYS) {
          localStorage.removeItem(key);
        }
      } catch {
        // ignore storage errors on teardown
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
  const lifetimeGems = profileData?.lifetime_gems ?? diamondsCount;
  const rank = computeRankTier(lifetimeGems, accuracyPct);
  const dailyStreak = profileData?.daily_streak ?? 0;
  const longestStreak = profileData?.longest_streak ?? 0;
  const dailyGoal = profileData?.daily_goal_questions ?? 25;
  const memberSince = profileData?.created_at
    ? new Date(profileData.created_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6 pb-16">
      <VirtusTelemetryPanel />
      {/* Header */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d172e] via-[#0b1324] to-[#080e1c] p-5 sm:p-6 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-cyan-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard</Link>
          <button
            type="button"
            onClick={() => void loadAll(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-white/30 hover:text-white transition"
          >
            <RefreshCw className={`h-3 w-3 ${refreshing ? "animate-spin text-cyan-400" : ""}`} />
            Refresh
          </button>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300 mb-2">
              <Settings className="h-3 w-3" /> Control Center
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Settings &amp; Profile
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Manage your academic profile, view live Diamonds &amp; rank tiers, connect with friends, and control your account.
            </p>
          </div>

          {memberSince && (
            <span className="rounded-xl border border-white/10 bg-zinc-950 px-3 py-1.5 text-[11px] font-mono text-zinc-400">
              Member since {memberSince}
            </span>
          )}
        </div>

        {/* Section Quick-Jump Nav (matches NavDrawer anchors) */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { href: "#profile", label: "Profile & Academic" },
            { href: "#stats", label: "Live Stats & Diamonds" },
            { href: "#network", label: "Friends & ID" },
            { href: "#account", label: "Account Control" },
          ].map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="rounded-xl border border-white/10 bg-[#070b14]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200 transition"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </div>

      {/* Toast Notice */}
      {savedNotice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-medium ${
            savedNotice.ok
              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
              : "border-rose-400/35 bg-rose-500/10 text-rose-200"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {savedNotice.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            {savedNotice.text}
          </span>
          <button
            type="button"
            onClick={() => setSavedNotice(null)}
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Loading skeleton */}
      {loading ? (
        <div className="space-y-4">
          <div className="h-56 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg animate-pulse" />
          <div className="h-48 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg animate-pulse" />
        </div>
      ) : (
        <>
          <AppearanceSoundCard />
          <StoreCosmeticsCard />

          {/* SECTION 1: PROFILE & ACADEMIC */}
          <section
            id="profile"
            className="scroll-mt-20 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-cyan-400" />
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Profile &amp; Academic Setup
                </h2>
              </div>
              {isDirty && (
                <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-amber-300">
                  Unsaved changes
                </span>
              )}
            </div>

            {/* Avatar & Identity Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/10 bg-black p-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative h-16 w-16 shrink-0">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Profile avatar"
                      className="h-16 w-16 rounded-2xl object-cover border border-cyan-400/40"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-zinc-900 font-display text-2xl font-bold text-cyan-300">
                      {(nameInput.trim() || "S")[0].toUpperCase()}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingPhoto}
                    aria-label="Upload profile photo"
                    className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white text-black hover:bg-cyan-300 transition disabled:opacity-50"
                  >
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                <div className="min-w-0 space-y-0.5">
                  <p className="truncate font-display text-base font-bold text-white">
                    {nameInput.trim() || "Student"}
                  </p>
                  {email && (
                    <p className="truncate text-xs text-zinc-400">{email}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingPhoto}
                      className="text-[11px] font-semibold text-cyan-300 hover:underline disabled:opacity-50"
                    >
                      {uploadingPhoto ? "Updating..." : "Change photo"}
                    </button>
                    {avatarUrl && (
                      <button
                        type="button"
                        onClick={() => void handleRemovePhoto()}
                        className="text-[11px] text-zinc-500 hover:text-rose-300"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* VAJRA Unique Code Pill */}
              <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  VAJRA Student ID
                </span>
                <div className="flex items-center gap-1.5">
                  <code className="rounded-lg border border-cyan-400/30 bg-zinc-950 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300">
                    {vajraId}
                  </code>
                  <button
                    type="button"
                    onClick={() => void handleCopyId("id")}
                    aria-label="Copy VAJRA ID"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-zinc-300 hover:border-cyan-400/50 hover:text-white transition"
                  >
                    {copiedId ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Your name"
                    maxLength={60}
                    className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Coaching Institute
                  </label>
                  <select
                    value={coachingInput}
                    onChange={(e) => setCoachingInput(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none transition"
                  >
                    {instituteNames.map((inst) => (
                      <option key={inst} value={inst}>
                        {inst}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Current Class
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {CLASS_OPTIONS.map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setClassInput(cls)}
                        className={`rounded-xl border py-2 text-xs font-semibold transition ${
                          classInput === cls
                            ? "border-cyan-400 bg-white text-black"
                            : "border-white/10 bg-black text-zinc-400 hover:text-white"
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Stream
                  </label>
                  <select
                    value={streamInput}
                    onChange={(e) => setStreamInput(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none transition"
                  >
                    {STREAM_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Target Exams Multi-Select */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    <Target className="h-3.5 w-3.5 text-cyan-400" />
                    Target Exams ({targetExamsInput.length} selected)
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TARGET_EXAM_OPTIONS.map((exam) => {
                    const active = targetExamsInput.includes(exam);
                    return (
                      <button
                        key={exam}
                        type="button"
                        onClick={() => toggleTargetExam(exam)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_12px_-4px_rgba(34,211,238,0.45)]"
                            : "border-white/10 bg-black text-zinc-400 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {active && <Check className="mr-1 inline h-3 w-3" />}
                        {exam}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black hover:bg-cyan-300 active:scale-95 transition disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {saving ? "Saving..." : "Save Profile Changes"}
                </button>
              </div>
            </form>
          </section>

          {/* SECTION 2: LIVE STATS & DIAMONDS (#stats) */}
          <section
            id="stats"
            className="scroll-mt-20 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-cyan-400" />
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Live Stats &amp; Diamonds
                </h2>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono font-semibold"
                style={{
                  borderColor: `${rank.current.color}66`,
                  color: rank.current.color,
                  backgroundColor: `${rank.current.color}14`,
                }}
              >
                <Trophy className="h-3 w-3" />
                {rank.current.name} Tier
              </span>
            </div>

            {/* Primary Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-cyan-400/30 bg-black p-4 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                  <Gem className="h-3 w-3" /> Diamonds
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  {diamondsCount.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] text-zinc-500">
                  Lifetime: {lifetimeGems.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black p-4 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-400">
                  <Flame className="h-3 w-3" /> Streak
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  {dailyStreak}d
                </p>
                <p className="text-[10px] text-zinc-500">Best: {longestStreak}d</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black p-4 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                  <Sparkles className="h-3 w-3" /> Accuracy
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  {accuracyPct}%
                </p>
                <p className="text-[10px] text-zinc-500">
                  {statsData?.total_correct ?? 0}/{statsData?.total_attempted ?? 0} solved
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black p-4 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-indigo-400">
                  <Clock className="h-3 w-3" /> Study Time
                </p>
                <p className="font-mono text-2xl font-bold text-white">
                  {formatFocusedTime(statsData?.time_spent_minutes ?? 0)}
                </p>
                <p className="text-[10px] text-zinc-500">
                  Daily goal: {dailyGoal} Qs
                </p>
              </div>
            </div>

            {/* Secondary Progress Counters */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-black px-3 py-3">
                <p className="font-mono text-lg font-bold text-white">
                  {statsData?.chapters_mastered ?? 0}
                </p>
                <p className="text-[10px] font-mono uppercase text-zinc-500">
                  Chapters Mastered
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black px-3 py-3">
                <p className="font-mono text-lg font-bold text-white">
                  {statsData?.tests_given ?? 0}
                </p>
                <p className="text-[10px] font-mono uppercase text-zinc-500">
                  Mocks Given
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black px-3 py-3">
                <p className="font-mono text-lg font-bold text-white">
                  {groupsCount}
                </p>
                <p className="text-[10px] font-mono uppercase text-zinc-500">
                  Study Groups
                </p>
              </div>
            </div>

            {/* Rank Tier Progress & Roadmap */}
            <div className="rounded-xl border border-white/10 bg-black p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Tier Progress: {rank.current.name}
                  {rank.next ? ` \u2192 ${rank.next.name}` : " (Max Tier)"}
                </span>
                <span className="font-mono text-cyan-300">
                  {Math.round(rank.progressPct)}%
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.max(2, rank.progressPct))}%`,
                    background: `linear-gradient(90deg, ${rank.current.color}, #22d3ee)`,
                  }}
                />
              </div>

              {rank.next && (
                <p className="text-[11px] text-zinc-400">
                  Next tier requires{" "}
                  <span className="font-mono text-zinc-200">
                    {rank.next.minLifetimeGems.toLocaleString("en-IN")}
                  </span>{" "}
                  lifetime gems and{" "}
                  <span className="font-mono text-zinc-200">
                    {rank.next.minAccuracyPct}%
                  </span>{" "}
                  accuracy (bonus: +{rank.next.tierUpBonusDiamonds} Diamonds).
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {RANK_TIERS.map((tier) => {
                  const unlocked =
                    lifetimeGems >= tier.minLifetimeGems &&
                    accuracyPct >= tier.minAccuracyPct;
                  return (
                    <span
                      key={tier.id}
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                        unlocked
                          ? "border-white/25 bg-white/10 text-white"
                          : "border-white/10 bg-zinc-950 text-zinc-600"
                      }`}
                    >
                      {tier.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 3: FRIENDS & REFERRAL ID */}
          <section
            id="network"
            className="scroll-mt-20 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-cyan-400" />
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Friends &amp; Study Network
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyId("ref")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-black px-3 py-1.5 text-[11px] font-semibold text-zinc-200 hover:border-cyan-400/50 hover:text-cyan-200 transition"
              >
                {copiedRef ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                Share Referral ID
              </button>
            </div>

            {/* Add Friend Form */}
            <form
              onSubmit={handleSendFriendRequest}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={friendIdInput}
                onChange={(e) => setFriendIdInput(e.target.value)}
                placeholder="Enter friend's VAJRA ID (e.g. VJR-123456)"
                className="flex-1 rounded-xl border border-white/10 bg-black px-3.5 py-2 text-xs sm:text-sm font-mono uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!friendIdInput.trim() || friendBusy}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-cyan-300 disabled:opacity-40 transition"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Send Request
              </button>
            </form>

            {/* Incoming Requests */}
            {incoming.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                  Incoming Requests ({incoming.length})
                </p>
                <div className="space-y-2">
                  {incoming.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-amber-500/[0.06] px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {req.sender_name}
                        </p>
                        <p className="font-mono text-[10px] text-zinc-400">
                          {req.sender_vajra_id}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleRespond(req.id, "accepted")}
                          disabled={friendBusy}
                          className="rounded-lg bg-emerald-400 px-3 py-1 text-[11px] font-semibold text-black hover:bg-emerald-300 transition"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleRespond(req.id, "declined")}
                          disabled={friendBusy}
                          className="rounded-lg border border-white/15 px-3 py-1 text-[11px] font-semibold text-zinc-300 hover:bg-white/10 transition"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Friends List */}
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Connected Friends ({friends.length})
              </p>
              {friends.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-black p-5 text-center text-xs text-zinc-500">
                  No friends connected yet. Share your VAJRA ID above or send a request.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {friends.map((fr) => (
                    <div
                      key={fr.vajraId}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs sm:text-sm font-semibold text-white">
                          {fr.name}
                        </p>
                        <p className="font-mono text-[10px] text-cyan-400">
                          {fr.vajraId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleRemoveFriend(fr.vajraId)}
                        disabled={friendBusy}
                        aria-label={`Remove ${fr.name}`}
                        className="rounded-lg border border-white/10 p-1.5 text-zinc-500 hover:border-rose-400/50 hover:text-rose-300 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <ReferAndEarnCard referralCode={vajraId} onSuccess={() => void loadAll(false)} />

          {/* SECTION 4: ACCOUNT CONTROL (#account) */}
          <section
            id="account"
            className="scroll-mt-20 rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 shadow-lg p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center gap-2 border-b border-white/10 pb-3.5">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <h2 className="font-display text-base sm:text-lg font-bold text-white">
                Account Control &amp; Data
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Export Snapshot */}
              <div className="rounded-xl border border-white/10 bg-black p-4 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">Export Profile Snapshot</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Download your academic setup, Diamonds balance, rank stats, and friend count as JSON.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportSnapshot}
                  className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-cyan-400/50 hover:text-white transition"
                >
                  <Download className="h-3.5 w-3.5 text-cyan-400" />
                  Download JSON
                </button>
              </div>

              {/* Clear Local Browser Cache */}
              <div className="rounded-xl border border-white/10 bg-black p-4 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">Reset Local Browser Cache</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Clears saved predictor scenarios, bookmarks, and local fallback keys on this device only. Cloud data stays intact.
                  </p>
                </div>
                {confirmClearCache ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClearLocalCache}
                      className="rounded-xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/30 transition"
                    >
                      Confirm Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearCache(false)}
                      className="rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearCache(true)}
                    className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
                    Clear Cache
                  </button>
                )}
              </div>
            </div>

            {/* Sign Out */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black p-4">
              <div>
                <p className="text-sm font-semibold text-white">Sign Out</p>
                <p className="text-xs text-zinc-500">
                  End your active session on this browser. You can sign back in anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleLogout()}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-white hover:text-black transition disabled:opacity-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                {loggingOut ? "Signing out..." : "Log Out"}
              </button>
            </div>

            {/* Danger Zone */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/35 bg-rose-500/[0.06] p-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-300">
                  <AlertTriangle className="h-4 w-4" />
                  Delete Account Permanently
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Removes your profile, mock history, bookmarks, stats, and Diamonds from VAJRA. This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmText("");
                  setDeleteError("");
                  setShowDeleteModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/50 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/30 transition"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Account
              </button>
            </div>
          </section>
        </>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div
          onClick={() => !deleting && setShowDeleteModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleDeleteAccount}
            className="w-full max-w-md rounded-2xl border border-rose-500/40 bg-zinc-950 p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <h3 className="inline-flex items-center gap-2 font-display text-base font-bold text-rose-300">
                  <AlertTriangle className="h-4 w-4" />
                  Confirm Account Deletion
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Type <code className="font-mono font-bold text-white">DELETE</code> below to permanently erase your account.
                </p>
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => {
                setDeleteConfirmText(e.target.value);
                setDeleteError("");
              }}
              placeholder="Type DELETE"
              autoComplete="off"
              className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-zinc-600 focus:border-rose-400 focus:outline-none"
            />

            {deleteError && (
              <p className="text-xs font-medium text-rose-300">{deleteError}</p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setShowDeleteModal(false)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={deleting || deleteConfirmText.trim() !== "DELETE"}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-40 transition"
              >
                {deleting ? "Deleting..." : "Permanently Delete"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
