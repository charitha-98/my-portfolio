"use client";

import React from "react";

const DUST_DOTS = [
  { top: "14%", left: "18%", size: 2, delay: "0s" },
  { top: "26%", left: "78%", size: 2.5, delay: "1.2s" },
  { top: "42%", left: "34%", size: 1.5, delay: "2.1s" },
  { top: "58%", left: "84%", size: 2, delay: "0.7s" },
  { top: "72%", left: "22%", size: 2, delay: "1.8s" },
  { top: "81%", left: "64%", size: 1.5, delay: "2.7s" },
];

export function CyberAuroraBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050711]"
    >
      {/* Emerald / Cyan Top-Left Glow */}
      <div className="aurora-orb-emerald absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-gradient-to-br from-emerald-500/20 via-cyan-500/12 to-transparent blur-3xl" />

      {/* Violet / Indigo Bottom-Right Glow */}
      <div className="aurora-orb-violet absolute -bottom-28 -right-24 w-[460px] h-[460px] sm:w-[600px] sm:h-[600px] rounded-full bg-gradient-to-tl from-violet-600/22 via-fuchsia-500/10 to-transparent blur-3xl" />

      {/* Center Subtle Cyan Accent */}
      <div className="aurora-orb-emerald absolute top-1/3 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full bg-cyan-400/[0.06] blur-3xl" />

      {/* Subtle Star / Data Dust Points */}
      {DUST_DOTS.map((dot, idx) => (
        <span
          key={idx}
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
          }}
          className="absolute rounded-full bg-cyan-200/45 animate-pulse"
        />
      ))}
    </div>
  );
}
