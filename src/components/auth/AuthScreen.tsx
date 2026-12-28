// ===== [SECTION: AUTH / AuthScreen] =====
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Loader2,
  Search,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { VajraLogo } from "@/components/ui/VajraLogo";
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
  if (score === 2) return { score: 2, label: "Fair", color: "bg-amber-400" };
  if (score === 3) return { score: 3, label: "Strong", color: "bg-sky-400" };
  return { score: 4, label: "Very Strong", color: "bg-emerald-400" };
}

async function generateNoncePair(): Promise<{ rawNonce: string; hashedNonce: string }> {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const rawNonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  const encoder = new TextEncoder();
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoder.encode(rawNonce));
  const hashedNonce = Array.from(new Uint8Array(hashBuffer), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
  return { rawNonce, hashedNonce };
}

interface GoogleButtonProps {
  mode: "login" | "signup";
  onError: (msg: string) => void;
  onBusy: (busy: boolean, status?: string | null) => void;
}

function GoogleDirectButton({ mode, onError, onBusy }: GoogleButtonProps) {
  const btnContainerRef = useRef<HTMLDivElement | null>(null);
  const clientId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "").trim();
  const [gsiReady, setGsiReady] = useState(false);

  useEffect(() => {
    if (!clientId || typeof window === "undefined") return;
    let cancelled = false;

    async function mountGoogleButton() {
      try {
        await new Promise<void>((resolve, reject) => {
          const existing = document.getElementById("google-gsi-sdk") as HTMLScriptElement | null;
          if (existing) {
            if ((window as unknown as { google?: { accounts?: { id?: unknown } } }).google?.accounts?.id) {
              return resolve();
            }
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error("GSI load failed")), { once: true });
            return;
          }
          const script = document.createElement("script");
          script.id = "google-gsi-sdk";
          script.src = "https://accounts.google.com/gsi/client";
          script.async = true;
          script.defer = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("GSI load failed"));
          document.head.appendChild(script);
        });

        if (cancelled || !btnContainerRef.current) return;

        const { rawNonce, hashedNonce } = await generateNoncePair();
        const googleApi = (
          window as unknown as {
            google?: {
              accounts?: {
                id?: {
                  initialize: (cfg: Record<string, unknown>) => void;
                  renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
                };
              };
            };
          }
        ).google;

        if (!googleApi?.accounts?.id) return;

        googleApi.accounts.id.initialize({
          client_id: clientId,
          nonce: hashedNonce,
          ux_mode: "popup",
          callback: async (response: { credential?: string }) => {
            if (!response?.credential) return;
            onError("");
            onBusy(true, "Signing in with Google...");
            try {
              const supabase = createClient();
              let { error } = await supabase.auth.signInWithIdToken({
                provider: "google",
                token: response.credential,
                nonce: rawNonce,
              });
              // Fallback without nonce if Skip Nonce Checks is enabled in Supabase
              if (error && /nonce/i.test(error.message)) {
                const retry = await supabase.auth.signInWithIdToken({
                  provider: "google",
                  token: response.credential,
                });
                error = retry.error;
              }
              if (error) {
                onError(`Google Sign-In error: ${error.message}`);
                onBusy(false, null);
                return;
              }
              await fetch("/api/auth/google-bootstrap", { method: "POST" });
              window.location.assign("/home");
            } catch {
              onError("Network error completing Google Sign-In.");
              onBusy(false, null);
            }
          },
        });

        btnContainerRef.current.innerHTML = "";
        const width = Math.min(380, Math.max(260, btnContainerRef.current.offsetWidth || 340));
        googleApi.accounts.id.renderButton(btnContainerRef.current, {
          type: "standard",
          theme: "filled_black",
          size: "large",
          shape: "rectangular",
          text: mode === "signup" ? "signup_with" : "continue_with",
          width,
        });
        setGsiReady(true);
      } catch {
        setGsiReady(false);
      }
    }

    void mountGoogleButton();
    return () => {
      cancelled = true;
    };
  }, [clientId, mode, onBusy, onError]);

  const handleLegacyOAuth = async () => {
    onError("");
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) {
      onError(`Google Sign-In error: ${error.message}`);
      return;
    }
    if (data?.url) window.location.href = data.url;
  };

  if (clientId) {
    return (
      <div className="w-full space-y-2">
        <div
          ref={btnContainerRef}
          style={{ colorScheme: "dark" }} className="flex min-h-[44px] w-full items-center justify-center rounded-xl overflow-hidden bg-[#131314] border border-white/10"
        />
        {!gsiReady && (
          <div className="flex h-11 w-full items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-xs text-slate-400">
            <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin text-sky-400" />
            Loading Google Sign-In...
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleLegacyOAuth}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-800 hover:border-sky-400/30 active:scale-[0.99] transition-all"
      >
        <GoogleIcon />
        {mode === "signup" ? "Sign Up with Google" : "Continue with Google"}
      </button>
    </div>
  );
}

export function AuthScreen() {
  const searchParams = useSearchParams();
  const isGoogleOnboarding = searchParams.get("onboarding") === "google";
  const oauthError = searchParams.get("error") === "oauth_failed";

  const [mode, setMode] = useState<AuthMode>(isGoogleOnboarding ? "google_onboarding" : "login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginInputUnlocked, setLoginInputUnlocked] = useState(false);

  const [fullName, setFullName] = useState("");
  const [studentClass, setStudentClass] = useState<StudentClass>("11th");
  const [institute, setInstitute] = useState("Other / Self-study");
  const [instituteSearch, setInstituteSearch] = useState("");
  const [instituteDropdownOpen, setInstituteDropdownOpen] = useState(false);

  const [usernameStatus, setUsernameStatus] = useState<{
    state: "idle" | "checking" | "available" | "unavailable";
    message: string;
  }>({ state: "idle", message: "" });

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    oauthError ? "Google sign-in could not be completed. Please try again." : null
  );
  const [failedLoginCount, setFailedLoginCount] = useState(0);

  const handleGoogleError = useCallback((msg: string) => {
    setErrorMsg(msg || null);
  }, []);

  const handleGoogleBusy = useCallback((busy: boolean, status?: string | null) => {
    setSubmitting(busy);
    setStatusMessage(status ?? null);
  }, []);

  const resetFormState = useCallback(() => {
    setUsername("");
    setPassword("");
    setShowPassword(false);
    setLoginInputUnlocked(false);
    setFullName("");
    setStudentClass("11th");
    setInstitute("Other / Self-study");
    setInstituteSearch("");
    setInstituteDropdownOpen(false);
    setUsernameStatus({ state: "idle", message: "" });
    setErrorMsg(null);
    setStatusMessage(null);
    setSubmitting(false);
  }, []);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) resetFormState();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [resetFormState]);

  useEffect(() => {
    if (!isGoogleOnboarding) return;
    setMode("google_onboarding");
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      const metaName = data.user?.user_metadata?.full_name;
      if (typeof metaName === "string") setFullName(metaName);
    });
  }, [isGoogleOnboarding]);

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
    }, 280);

    return () => clearTimeout(timer);
  }, [username, mode]);

  const filteredInstitutes = useMemo(() => {
    const q = instituteSearch.trim().toLowerCase();
    if (!q) return COACHING_INSTITUTES;
    return COACHING_INSTITUTES.filter((item) => item.toLowerCase().includes(q));
  }, [instituteSearch]);

  const pwStrength = useMemo(() => getPasswordStrength(password), [password]);

  const switchMode = (next: AuthMode) => {
    resetFormState();
    setMode(next);
  };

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
    setStatusMessage("Verifying credentials...");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: usernameToInternalEmail(cleanUser),
        password,
      });

      if (error) {
        setFailedLoginCount((c) => c + 1);
        setErrorMsg("Invalid username or password. Please check and try again.");
        setSubmitting(false);
        setStatusMessage(null);
        return;
      }

      setStatusMessage("Opening workspace...");
      window.location.assign("/home");
    } catch {
      setErrorMsg("Network error while signing in. Please try again.");
      setSubmitting(false);
      setStatusMessage(null);
    }
  };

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
    setStatusMessage("Creating student profile...");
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
        setSubmitting(false);
        setStatusMessage(null);
        return;
      }

      setStatusMessage(`ID ${data.userCode} ready · Loading workspace...`);
      const supabase = createClient();
      await supabase.auth.signInWithPassword({
        email: data.internalEmail,
        password,
      });

      window.location.assign("/home");
    } catch {
      setErrorMsg("Network error during registration. Please try again.");
      setSubmitting(false);
      setStatusMessage(null);
    }
  };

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
    setStatusMessage("Saving student profile...");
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
        setSubmitting(false);
        setStatusMessage(null);
        return;
      }

      window.location.assign("/home");
    } catch {
      setErrorMsg("Network error while saving profile.");
      setSubmitting(false);
      setStatusMessage(null);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#050507] text-slate-100 safe-top safe-bottom">
      {/* Flagship Obsidian-Sapphire-Gold Ambient Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,#000_65%,transparent_100%)]" />
        <div className="absolute -top-44 left-1/2 -translate-x-1/2 h-[460px] w-[760px] rounded-full bg-white/[0.07] blur-[140px]" />
        <div className="absolute top-1/3 -left-24 h-[300px] w-[340px] rounded-full bg-sky-400/[0.06] blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[340px] w-[440px] rounded-full bg-zinc-400/[0.06] blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full border-b border-white/[0.06] bg-[#050507]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <VajraLogo size="md" />
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-400">Built for the Top 1%</span>
        </div>
      </header>

      {/* Centered Glass Auth Card */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className="mb-7 flex flex-col items-center text-center max-w-md vajra-fade-up">
          <VajraLogo size="lg" className="mb-3 drop-shadow-[0_0_24px_rgba(56,189,248,0.28)]" />
          <p className="text-sm sm:text-[15px] font-medium tracking-tight text-zinc-300">Forged for those who aim higher.</p></div>

        <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.11] bg-[#0B0C10]/90 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_30px_90px_-25px_rgba(255,255,255,0.12)] vajra-fade-up">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          {mode !== "google_onboarding" ? (
            <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-950/90 p-1 border border-white/[0.08]">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={cn(
                  "rounded-lg py-2 text-xs sm:text-sm font-display font-semibold transition-all duration-200",
                  mode === "login"
                    ? "bg-sky-500/20 text-sky-200 border border-sky-400/30 shadow-sm"
                    : "text-slate-400 hover:text-white"
                )}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={cn(
                  "rounded-lg py-2 text-xs sm:text-sm font-display font-semibold transition-all duration-200",
                  mode === "signup"
                    ? "bg-sky-500/20 text-sky-200 border border-sky-400/30 shadow-sm"
                    : "text-slate-400 hover:text-white"
                )}
              >
                Create Account
              </button>
            </div>
          ) : (
            <div className="mb-5 text-center">
              <h1 className="font-display text-lg font-bold text-white">Complete Student Profile</h1>
              <p className="text-xs text-slate-400 mt-1">
                Set your unique username, batch, and coaching institute to continue.
              </p>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-red-200"
            >
              {errorMsg}
            </div>
          )}

          {mode === "login" && (
            <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
              <div>
                <label htmlFor="login-username" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Username
                </label>
                <input
                  id="login-username"
                  name="handle_entry"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="none"
                  readOnly={!loginInputUnlocked}
                  onFocus={() => setLoginInputUnlocked(true)}
                  onPointerDown={() => setLoginInputUnlocked(true)}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    name="secret_key_entry"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-bwignore="true"
                    readOnly={!loginInputUnlocked}
                    onFocus={() => setLoginInputUnlocked(true)}
                    onPointerDown={() => setLoginInputUnlocked(true)}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-6px_rgba(56,189,248,0.5)] hover:brightness-110 active:scale-[0.99] disabled:opacity-50 transition-all"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{statusMessage ?? "Signing in..."}</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="relative my-4 flex items-center justify-center">
                <span className="h-px w-full bg-white/[0.08]" />
                <span className="bg-[#0B1120] px-3 text-[11px] uppercase tracking-wider text-slate-500">
                  or
                </span>
                <span className="h-px w-full bg-white/[0.08]" />
              </div>

              <GoogleDirectButton
                mode="login"
                onError={handleGoogleError}
                onBusy={handleGoogleBusy}
              />

              <p className="pt-2 text-center text-xs text-slate-400">
                New to VAJRA?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="font-semibold text-sky-400 hover:underline"
                >
                  Create an account
                </button>
              </p>
            </form>
          )}

          {(mode === "signup" || mode === "google_onboarding") && (
            <form
              onSubmit={mode === "signup" ? handleSignup : handleCompleteGoogleProfile}
              autoComplete="off"
              className="space-y-3.5"
            >
              <div>
                <label htmlFor="signup-fullname" className="block text-xs font-medium text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  id="signup-fullname"
                  name="vajra_reg_name"
                  type="text"
                  autoComplete="off"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="signup-username" className="block text-xs font-medium text-slate-300 mb-1">
                  Username
                </label>
                <div className="relative">
                  <input
                    id="signup-username"
                    name="vajra_reg_user"
                    type="text"
                    autoComplete="off"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ""))}
                    placeholder="Choose a unique username"
                    className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2">
                    {usernameStatus.state === "checking" && (
                      <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                    )}
                    {usernameStatus.state === "available" && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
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
                        ? "text-emerald-400"
                        : usernameStatus.state === "unavailable"
                        ? "text-red-300"
                        : "text-slate-400"
                    )}
                  >
                    {usernameStatus.message}
                  </p>
                )}
              </div>

              {mode === "signup" && (
                <div>
                  <label htmlFor="signup-password" className="block text-xs font-medium text-slate-300 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      name="vajra_reg_pass"
                      type={showPassword ? "text" : "password"}
                      autoComplete="off"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {password.length > 0 && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="grid flex-1 grid-cols-4 gap-1">
                        {[1, 2, 3, 4].map((lvl) => (
                          <span
                            key={lvl}
                            className={cn(
                              "h-1 rounded-full transition-colors",
                              pwStrength.score >= lvl ? pwStrength.color : "bg-slate-800"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-slate-400">{pwStrength.label}</span>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="signup-class" className="block text-xs font-medium text-slate-300 mb-1">
                  Class / Target Batch
                </label>
                <select
                  id="signup-class"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value as StudentClass)}
                  className="w-full rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="11th">Class 11th</option>
                  <option value="12th">Class 12th</option>
                  <option value="Dropper">Dropper</option>
                </select>
              </div>

              <div className="relative">
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Coaching Institute
                </label>
                <button
                  type="button"
                  onClick={() => setInstituteDropdownOpen((o) => !o)}
                  className="flex w-full items-center justify-between rounded-xl border border-white/[0.1] bg-slate-950/90 px-3.5 py-2.5 text-left text-sm text-white hover:border-slate-600 focus:outline-none"
                >
                  <span className="truncate">{institute}</span>
                  <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                </button>

                {instituteDropdownOpen && (
                  <div className="absolute left-0 right-0 z-30 mt-1.5 rounded-xl border border-slate-700 bg-slate-950 p-2 shadow-2xl">
                    <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 mb-1.5">
                      <Search className="h-3.5 w-3.5 text-sky-400" />
                      <input
                        type="text"
                        value={instituteSearch}
                        onChange={(e) => setInstituteSearch(e.target.value)}
                        placeholder="Search institute..."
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
                              ? "bg-sky-500/20 text-sky-300 font-semibold"
                              : "text-slate-200 hover:bg-slate-800"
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
                          className="w-full rounded-lg px-3 py-2 text-left text-xs text-sky-400"
                        >
                          Select &ldquo;Other / Self-study&rdquo;
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-6px_rgba(56,189,248,0.5)] hover:brightness-110 active:scale-[0.99] disabled:opacity-50 transition-all mt-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{statusMessage ?? "Creating account..."}</span>
                  </>
                ) : (
                  <span>
                    {mode === "signup" ? "Create Account" : "Save Profile & Continue"}
                  </span>
                )}
              </button>

              {mode === "signup" && (
                <>
                  <div className="relative my-3 flex items-center justify-center">
                    <span className="h-px w-full bg-white/[0.08]" />
                    <span className="bg-[#0B1120] px-3 text-[11px] uppercase tracking-wider text-slate-500">
                      or
                    </span>
                    <span className="h-px w-full bg-white/[0.08]" />
                  </div>

                  <GoogleDirectButton
                    mode="signup"
                    onError={handleGoogleError}
                    onBusy={handleGoogleBusy}
                  />
                </>
              )}
            </form>
          )}
        </div>
      </main>

      <footer className="relative z-10 py-5 text-center text-xs text-slate-500">
        Made in India <span className="text-pink-400">♥</span>
      </footer>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z" />
      <path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z" />
    </svg>
  );
}
// ===== [END SECTION] =====