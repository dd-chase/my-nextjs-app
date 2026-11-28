"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Hardcoded valid credentials
const VALID_USERNAME = "ace";
const VALID_PASSWORD = "prism2026";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    if (e) e.preventDefault();

    // Check for empty fields
    if (!username.trim() || !password.trim()) {
      setError("Missing credentials: both fields are required.");
      return;
    }

    // Check for wrong username
    if (username !== VALID_USERNAME) {
      setError("Unknown operator handle.");
      return;
    }

    // Check for wrong password
    if (password !== VALID_PASSWORD) {
      setError("Passkey verification failed.");
      return;
    }

    // Clear error and navigate to profile
    setError("");
    router.push("/profile");
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#060811] flex items-center justify-center p-4 font-sans text-slate-100">
      {/* Layered Iridescent Light Mesh Behind the Glass */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-teal-400/25 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-1/5 h-[30rem] w-[30rem] rounded-full bg-amber-500/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-violet-600/30 blur-[120px]" />

      {/* Diagonal Glass Refraction Beam */}
      <div className="pointer-events-none absolute -inset-x-40 top-1/3 h-40 -rotate-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent blur-xl" />

      {/* Main Frosted Glass Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-[28px] border border-white/20 bg-gradient-to-b from-white/[0.12] to-white/[0.03] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-2xl">
        {/* Top Metadata Strip */}
        <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4 text-[11px] font-mono tracking-widest text-slate-300/80 uppercase">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
            AETHER // NODE 10 - UPDATED
          </span>
          <span className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] text-amber-200/90">
            ENCRYPTED
          </span>
        </div>

        {/* Custom Geometric Prism Emblem & Title */}
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md">
            <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
              <polygon
                points="20,4 35,31 5,31"
                stroke="url(#prismGrad)"
                strokeWidth="2.2"
                fill="rgba(255,255,255,0.06)"
              />
              <line
                x1="20"
                y1="4"
                x2="20"
                y2="31"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="prismGrad" x1="5" y1="4" x2="35" y2="31">
                  <stop offset="0%" stopColor="#2dd4bf" />
                  <stop offset="50%" stopColor="#f8fafc" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Prism Gate
            </h1>
            <p className="text-xs text-slate-300/75">
              Verify operator credentials to unlock session
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Username Input */}
          <div className="rounded-2xl border border-white/15 bg-black/25 p-3.5 transition focus-within:border-teal-300/60 focus-within:bg-black/35">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-teal-300/90">
              Operator Handle
            </label>
            <input
              type="text"
              placeholder="ace"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          {/* Password Input */}
          <div className="rounded-2xl border border-white/15 bg-black/25 p-3.5 transition focus-within:border-amber-300/60 focus-within:bg-black/35">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-amber-300/90">
              Passkey
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="prism2026"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          {/* Show Password Toggle */}
          <div className="flex items-center justify-between px-1 pt-1">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-300 select-none hover:text-white transition">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="h-4 w-4 rounded border-white/30 bg-white/10 accent-teal-400 cursor-pointer"
              />
              <span>Show Password</span>
            </label>
            <span className="font-mono text-[11px] text-slate-400">
              KEY: ace / prism2026
            </span>
          </div>

          {/* Error Display */}
          {error && (
            <p className="rounded-xl border border-rose-400/40 bg-rose-500/20 px-3.5 py-2.5 text-center text-xs font-medium text-rose-200 backdrop-blur-md">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="button"
            onClick={handleLogin}
            className="mt-2 w-full rounded-2xl border border-white/30 bg-gradient-to-r from-teal-400/80 via-emerald-300/80 to-amber-300/80 py-3.5 text-sm font-bold tracking-wide text-slate-950 shadow-[0_0_25px_rgba(45,212,191,0.35)] transition duration-200 hover:brightness-110 active:scale-[0.99] cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
