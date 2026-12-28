"use client";

import Image from "next/image";

export function HeroBreakout() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[300px] sm:max-w-[360px] items-center justify-center select-none overflow-hidden rounded-full">
      {/* Ambient cyan & emerald aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-transparent to-emerald-400/25 blur-2xl animate-pulse"
      />

      {/* Single rotating outer ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-full border-2 border-cyan-400/60 shadow-[0_0_35px_rgba(34,211,238,0.35)] [animation:spin_18s_linear_infinite]"
      />

      {/* Single portrait container */}
      <div className="relative h-[88%] w-[88%] overflow-hidden rounded-full border border-emerald-400/40 bg-[#050a14]">
        <Image
          src="/hero-portrait.png"
          alt="Charitha Eranga portrait"
          fill
          sizes="(max-width: 768px) 300px, 360px"
          priority
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
