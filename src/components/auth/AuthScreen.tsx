// ===== [SECTION: AUTH / AuthScreen] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Loader2,
  Search,
  ChevronDown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { VajraLogo } from "@/components/ui/VajraLogo";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { THEME_CONFIG } from "@/config/theme.config";
import { COACHING_INSTITUTES } from "@/config/institutes.config";
import { createClient } from "@/lib/supabase/client";
import { usernameToInternalEmail, cn } from "@/lib/utils";
import type { StudentClass } from "@/types/database.types";

type AuthMode = "login" | "signup" | "google_onboarding";

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "bg-slate-700" };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { score: 1, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { score: 2, label: "Fair", color: "bg-vajra-amber" };
  if (score === 3) return { score: 3, label: "Strong", color: "bg-vajra-cyan" };
  return { score: 4, label: "Diamond-Hard", color: "bg-vajra-green" };
}

export function AuthScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isGoogleOnboarding = searchParams.get("onboarding") === "google";
  const oauthError = searchParams.get("error") === "oauth_failed";

  const [mode, setMode] = useState<AuthMode>(isGoogleOnboarding ? "google_onboarding" : "login");

  // Shared & Login fields
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Sign-up specific fields
  const [fullName, setFullName] = useState("");
  const [studentClass, setStudentClass] = useState<StudentClass>("11th");
  const [institute, setInstitute] = useState("Other / Self-study");
  const [instituteSearch, setInstituteSearch] = useState("");
  const [instituteDropdownOpen, setInstituteDropdownOpen] = useState(false);

  // Live username check state
  const [usernameStatus, setUsernameStatus] = useState<{
    state: "idle" | "checking" | "available" | "unavailable";
    message: string;
  }>({ state: "idle", message: "" });

  // Submission, rate-limit & created ID banner
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    oauthError ? "Google sign-in could not be completed. Please try again." : null
  );
  const [createdUserCode, setCreatedUserCode] = useState<string | null>(null);
  const [failedLoginCount, setFailedLoginCount] = useState(0);

  // Pre-fill Google full name when onboarding
  useEffect(() => {
    if (!isGoogleOnboarding) return;
    setMode("google_onboarding");
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      const metaName = data.user?.user_metadata?.full_name;
      if (typeof metaName === "string") setFullName(metaName);
    });
  }, [isGoogleOnboarding]);

  // Debounced live username availability check during Sign Up / Onboarding
  useEffect(() => {
    if (mode === "login") return;
    const clean = username.trim().toLowerCase();
    if (!clean) {
      setUsernameStatus({ state: "idle", message: "" });
      return;
    }
    if (clean.length < 3) {
      setUsernameStatus({
        state: "unavailable",
        message: "Minimum 3 characters required.",
      });
      return;
    }

    setUsernameStatus({ state: "checking", message: "Checking availability..." });
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/auth/check-username?username=${encodeURIComponent(clean)}`
        );
        const data = await res.json();
        setUsernameStatus({
          state: data.available ? "available" : "unavailable",
          message: data.reason ?? "",
        });
      } catch {
        setUsernameStatus({ state: "idle", message: "" });
      }
    }, 320);

    return () => clearTimeout(timer);
  }, [username, mode]);

  const filteredInstitutes = useMemo(() => {
    const q = instituteSearch.trim().toLowerCase();
    if (!q) return COACHING_INSTITUTES;
    return COACHING_INSTITUTES.filter((item) => item.toLowerCase().includes(q));
  }, [instituteSearch]);

  const pwStrength = useMemo(() => getPasswordStrength(password), [password]);

  // Handle Username + Password Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (failedLoginCount >= 5) {
      setErrorMsg("Too many failed attempts. Please wait 30 seconds before trying again.");
      return;
    }

    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser || !password) {
      setErrorMsg("Enter both your username and password.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: usernameToInternalEmail(cleanUser),
        password,
      });

      if (error) {
        setFailedLoginCount((c) => c + 1);
        setErrorMsg("Invalid username or password. Please check and try again.");
        return;
      }

      router.replace("/home");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  // Handle New Account Sign Up
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (usernameStatus.state !== "available") {
      setErrorMsg("Please choose an available username.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          username: username.trim().toLowerCase(),
          password,
          coachingInstitute: institute,
          studentClass,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Sign up failed.");
        return;
      }

      // Sign in immediately on the client for persistent session
      const supabase = createClient();
      await supabase.auth.signInWithPassword({
        email: data.internalEmail,
        password,
      });

      setCreatedUserCode(data.userCode);
      setTimeout(() => {
        router.replace("/home");
        router.refresh();
      }, 1400);
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Google OAuth Profile Completion
  const handleCompleteGoogleProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (usernameStatus.state !== "available") {
      setErrorMsg("Please pick an available username.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/complete-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          username: username.trim().toLowerCase(),
          coachingInstitute: institute,
          studentClass,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Could not complete profile.");
        return;
      }

      setCreatedUserCode(data.userCode);
      setTimeout(() => {
        router.replace("/home");
        router.refresh();
      }, 1400);
    } finally {
      setSubmitting(false);
    }
  };

  // Trigger Google OAuth Redirect
  const handleGoogleAuth = async () => {
    setErrorMsg(null);
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) {
      setErrorMsg("Could not start Google sign-in. Check Google OAuth settings.");
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden safe-top safe-bottom">
      {/* Subtle Diamond Geometric Motif Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] sm:h-[820px] sm:w-[820px] opacity-25"
      >
        <defs>
          <linearGradient id="bgFacet" x1="0" y1="0" x2="800" y2="800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FF3DCB" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <polygon points="400,40 740,300 400,760 60,300" fill="none" stroke="url(#bgFacet)" strokeWidth="1.5" />
        <polygon points="400,115 655,300 400,685 145,300" fill="none" stroke="url(#bgFacet)" strokeWidth="1" />
        <line x1="60" y1="300" x2="740" y2="300" stroke="url(#bgFacet)" strokeWidth="1" />
        <line x1="400" y1="40" x2="400" y2="760" stroke="url(#bgFacet)" strokeWidth="1" />
      </svg>

      {/* Brand Header */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-6 text-center max-w-md"
      >
        <div className="flex justify-center mb-3">
          <VajraLogo size="lg" />
        </div>
        <p className="font-display text-sm sm:text-base font-semibold tracking-wide text-vajra-ice">
          {THEME_CONFIG.slogan}
        </p>
        <p className="mt-1 text-xs sm:text-sm tracking-widest uppercase text-vajra-cyan/85">
          {THEME_CONFIG.tagline}
        </p>
      </motion.div>

      {/* Main Auth Glass Card */}
      <GlassCard className="relative z-10 w-full max-w-md p-6 sm:p-8" shimmer={false}>
        {/* Permanent User ID Confirmation Overlay upon Sign Up */}
        <AnimatePresence>
          {createdUserCode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-5 rounded-2xl border border-vajra-green/40 bg-vajra-green/10 p-4 text-center"
            >
              <p className="text-xs uppercase tracking-wider text-vajra-green font-semibold">
                ✦ Account Forged! Permanent User ID
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white tracking-widest">
                {createdUserCode}
              </p>
              <p className="mt-1 text-xs text-slate-300">Entering your dashboard...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mode Tabs (Hidden during Google onboarding) */}
        {mode !== "google_onboarding" ? (
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-950/70 p-1.5 border border-white/10">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMsg(null);
              }}
              className={cn(
                "rounded-xl py-2.5 text-xs sm:text-sm font-display font-semibold transition-all",
                mode === "login"
                  ? "bg-gradient-to-r from-vajra-cyan/25 to-vajra-violet/30 text-white shadow-neon-cyan"
                  : "text-slate-400 hover:text-white"
              )}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrorMsg(null);
              }}
              className={cn(
                "rounded-xl py-2.5 text-xs sm:text-sm font-display font-semibold transition-all",
                mode === "signup"
                  ? "bg-gradient-to-r from-vajra-cyan/25 to-vajra-violet/30 text-white shadow-neon-cyan"
                  : "text-slate-400 hover:text-white"
              )}
            >
              Create Account
            </button>
          </div>
        ) : (
          <div className="mb-5 text-center">
            <h2 className="font-display text-lg font-bold text-white">Complete Your Profile</h2>
            <p className="text-xs text-slate-400 mt-1">
              Set your unique VAJRA username, class, and institute to generate your User ID.
            </p>
          </div>
        )}

        {/* Inline Friendly Error Banner */}
        {errorMsg && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2.5 text-xs sm:text-sm text-red-200"
          >
            {errorMsg}
          </div>
        )}

        {/* FORM: LOGIN */}
        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-username" className="block text-xs font-medium text-slate-300 mb-1.5">
                Username
              </label>
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. arjun_jee26"
                className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-3 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-vajra-cyan"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <NeonButton type="submit" disabled={submitting} className="w-full mt-2" size="lg">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-vajra-cyan" />}
              {submitting ? "Entering Arena..." : "Login"}
            </NeonButton>

            <div className="relative my-4 flex items-center justify-center">
              <span className="h-px w-full bg-white/10" />
              <span className="bg-[#0b1126] px-3 text-[11px] uppercase tracking-wider text-slate-400">
                or
              </span>
              <span className="h-px w-full bg-white/10" />
            </div>

            <NeonButton
              type="button"
              variant="secondary"
              onClick={handleGoogleAuth}
              className="w-full"
            >
              <GoogleIcon />
              Continue with Google
            </NeonButton>

            <p className="pt-2 text-center text-xs text-slate-400">
              New to VAJRA?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setErrorMsg(null);
                }}
                className="font-semibold text-vajra-cyan hover:underline"
              >
                Create account
              </button>
            </p>
          </form>
        )}

        {/* FORM: SIGN UP OR GOOGLE ONBOARDING */}
        {(mode === "signup" || mode === "google_onboarding") && (
          <form
            onSubmit={mode === "signup" ? handleSignup : handleCompleteGoogleProfile}
            className="space-y-3.5"
          >
            {/* Full Name */}
            <div>
              <label htmlFor="signup-fullname" className="block text-xs font-medium text-slate-300 mb-1">
                Full Name
              </label>
              <input
                id="signup-fullname"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Manvith Ranga"
                className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
              />
            </div>

            {/* Unique Username with Live Availability Check */}
            <div>
              <label htmlFor="signup-username" className="block text-xs font-medium text-slate-300 mb-1">
                Username (Unique)
              </label>
              <div className="relative">
                <input
                  id="signup-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ""))}
                  placeholder="e.g. manvith.jee"
                  className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2">
                  {usernameStatus.state === "checking" && (
                    <Loader2 className="h-4 w-4 animate-spin text-vajra-cyan" />
                  )}
                  {usernameStatus.state === "available" && (
                    <CheckCircle2 className="h-4 w-4 text-vajra-green" />
                  )}
                  {usernameStatus.state === "unavailable" && (
                    <XCircle className="h-4 w-4 text-red-400" />
                  )}
                </span>
              </div>
              {usernameStatus.message && (
                <p
                  className={cn(
                    "mt-1 text-[11px]",
                    usernameStatus.state === "available"
                      ? "text-vajra-green"
                      : usernameStatus.state === "unavailable"
                      ? "text-red-300"
                      : "text-slate-400"
                  )}
                >
                  {usernameStatus.message}
                </p>
              )}
            </div>

            {/* Password + Strength Meter (Only for standard Sign Up) */}
            {mode === "signup" && (
              <div>
                <label htmlFor="signup-password" className="block text-xs font-medium text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-vajra-cyan"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {/* 4-Segment Strength Bar */}
                {password.length > 0 && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="grid flex-1 grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((lvl) => (
                        <span
                          key={lvl}
                          className={cn(
                            "h-1 rounded-full transition-colors",
                            pwStrength.score >= lvl ? pwStrength.color : "bg-white/10"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-slate-300">{pwStrength.label}</span>
                  </div>
                )}
              </div>
            )}

            {/* Class Dropdown (11th, 12th, Dropper) */}
            <div>
              <label htmlFor="signup-class" className="block text-xs font-medium text-slate-300 mb-1">
                Class / Target Batch
              </label>
              <select
                id="signup-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value as StudentClass)}
                className="w-full rounded-xl border border-vajra-ice/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-vajra-cyan focus:outline-none focus:ring-1 focus:ring-vajra-cyan"
              >
                <option value="11th">Class 11th</option>
                <option value="12th">Class 12th</option>
                <option value="Dropper">Dropper</option>
              </select>
            </div>

            {/* Searchable Coaching Institute Dropdown */}
            <div className="relative">
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Coaching Institute
              </label>
              <button
                type="button"
                onClick={() => setInstituteDropdownOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-xl border border-vajra-ice/15 bg-slate-950/70 px-3.5 py-2.5 text-left text-sm text-white hover:border-vajra-cyan/50 focus:outline-none"
              >
                <span className="truncate">{institute}</span>
                <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
              </button>

              {instituteDropdownOpen && (
                <div className="absolute left-0 right-0 z-30 mt-1.5 rounded-2xl border border-vajra-cyan/30 bg-[#080d20] p-2 shadow-2xl">
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950 px-2.5 py-1.5 mb-1.5">
                    <Search className="h-3.5 w-3.5 text-vajra-cyan" />
                    <input
                      type="text"
                      value={instituteSearch}
                      onChange={(e) => setInstituteSearch(e.target.value)}
                      placeholder="Search Allen, PW, FIITJEE, Narayana..."
                      className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-0.5">
                    {filteredInstitutes.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setInstitute(item);
                          setInstituteDropdownOpen(false);
                          setInstituteSearch("");
                        }}
                        className={cn(
                          "w-full rounded-lg px-3 py-2 text-left text-xs transition",
                          institute === item
                            ? "bg-vajra-cyan/20 text-vajra-cyan font-semibold"
                            : "text-slate-200 hover:bg-white/10"
                        )}
                      >
                        {item}
                      </button>
                    ))}
                    {filteredInstitutes.length === 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setInstitute("Other / Self-study");
                          setInstituteDropdownOpen(false);
                        }}
                        className="w-full rounded-lg px-3 py-2 text-left text-xs text-vajra-cyan"
                      >
                        Select &ldquo;Other / Self-study&rdquo;
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <NeonButton type="submit" disabled={submitting} className="w-full mt-2" size="lg">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-vajra-green" />
              )}
              {submitting
                ? "Forging User ID..."
                : mode === "signup"
                ? "Create Account & Generate ID"
                : "Save Profile & Enter VAJRA"}
            </NeonButton>

            {mode === "signup" && (
              <>
                <div className="relative my-3 flex items-center justify-center">
                  <span className="h-px w-full bg-white/10" />
                  <span className="bg-[#0b1126] px-3 text-[11px] uppercase tracking-wider text-slate-400">
                    or
                  </span>
                  <span className="h-px w-full bg-white/10" />
                </div>

                <NeonButton
                  type="button"
                  variant="secondary"
                  onClick={handleGoogleAuth}
                  className="w-full"
                >
                  <GoogleIcon />
                  Sign Up with Google
                </NeonButton>
              </>
            )}
          </form>
        )}
      </GlassCard>

      {/* Subtle Footer */}
      <p className="relative z-10 mt-6 text-center text-xs text-slate-400">
        {THEME_CONFIG.footerText}{" "}
        <span className="text-vajra-pink drop-shadow-[0_0_8px_rgba(255,61,203,0.9)]">♥</span>
      </p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
      />
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z"
      />
    </svg>
  );
}
// ===== [END SECTION] =====