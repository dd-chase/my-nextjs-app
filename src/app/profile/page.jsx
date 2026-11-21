"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState("/avatar.jpg");

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarUrl(URL.createObjectURL(file));
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#060811] flex items-center justify-center p-4 font-sans text-slate-100">
      {/* Ambient Light Orbs */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-teal-400/25 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/20 blur-[130px]" />

      {/* Holographic Glass ID Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-[28px] border border-white/20 bg-gradient-to-b from-white/[0.12] to-white/[0.03] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-2xl">
        {/* Card Header Strip */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] tracking-widest text-slate-300/80 uppercase">
          <span>ID PASS // 0049-ACE</span>
          <span className="flex items-center gap-1.5 text-teal-300">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
            ACTIVE
          </span>
        </div>

        {/* Profile Image inside Dual Glass Bezel */}
        <div className="flex items-center gap-5">
          <label className="group relative h-24 w-24 shrink-0 cursor-pointer rounded-2xl border border-white/30 bg-white/[0.08] p-1.5 shadow-[0_0_30px_rgba(45,212,191,0.25)] backdrop-blur-md">
            <img
              src={avatarUrl}
              alt="Admin Avatar"
              className="h-full w-full rounded-xl object-cover"
            />
            <span className="absolute inset-1.5 flex items-center justify-center rounded-xl bg-black/60 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 transition group-hover:opacity-100">
              Change
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          <div>
            <span className="inline-block rounded-md border border-amber-300/30 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
              Admin
            </span>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
              Ace Crujedo
            </h1>
            <p className="font-mono text-xs text-slate-300/75">@ace • Prism Node</p>
          </div>
        </div>

        {/* Frosted Telemetry Sub-Panels */}
        <div className="my-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/15 bg-black/25 p-3.5 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Sector
            </p>
            <p className="mt-1 text-sm font-semibold text-teal-300">
              Spatial UI Lab
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/25 p-3.5 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Session Key
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-amber-200">
              #PRISM-88X
            </p>
          </div>
        </div>

        {/* Back to Login Button using router.back() */}
        <button
          type="button"
          onClick={() => router.back()}
          className="w-full rounded-2xl border border-white/25 bg-white/[0.08] py-3.5 text-sm font-semibold tracking-wide text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md transition duration-200 hover:border-teal-300/60 hover:bg-white/[0.15] active:scale-[0.99] cursor-pointer"
        >
          ← Back to Login
        </button>
      </div>
    </main>
  );
}