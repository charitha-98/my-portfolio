"use client";

import Image from "next/image";

export function HeroBreakout() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center select-none">
      {/* Ambient cyan & emerald aura */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-transparent to-emerald-400/25 blur-2xl animate-pulse" />

      {/* Rotating outer ring */}
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full border-2 border-cyan-400/60 shadow-[0_0_35px_rgba(34,211,238,0.35)] [animation:spin_18s_linear_infinite]"
      />

     

      

      {/* Breakout layer (head/shoulders stepping out of the ring) */}
      <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center">
  <div className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-cyan-500/25 via-transparent to-emerald-400/25 blur-2xl" />
  <div
    aria-hidden="true"
    className="absolute inset-0 rounded-full border border-cyan-400/50 shadow-[0_0_32px_rgba(34,211,238,0.28)] [animation:spin_20s_linear_infinite]"
  />
  <div className="relative h-[88%] w-[88%] overflow-hidden rounded-full border border-emerald-400/40 bg-[#050a14]">
    <Image
      src="/hero-portrait.png"
      alt="Charitha portrait"
      fill
      sizes="(max-width: 968px) 720px, 760px"
      priority
      className="object-cover object-top"
    />
  </div>
</div>

      <style jsx>{`
        @keyframes breakoutFloat {
          0%,
          100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.03);
          }
        }
      `}</style>
    </div>
  );
}
