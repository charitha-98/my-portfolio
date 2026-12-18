"use client";

import React from "react";
import { TECH_STACK, type TechItem } from "../data/tech-stack";
import { TechIcon } from "../data/tech-icon";

export const HERO_STRIP_IDS: TechItem["id"][] = [
  "nextjs",
  "typescript",
  "supabase",
  "gemini",
  "groq",
  "rag",
  "flutter",
  "c-win32",
  "github",
];


const ACCENT_DOT: Record<TechItem["accent"], string> = {
  cyan: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
  emerald: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
  violet: "text-violet-300 border-violet-400/30 bg-violet-500/10",
  amber: "text-amber-300 border-amber-400/30 bg-amber-500/10",
};

export function HeroStackStrip() {
  const items = TECH_STACK.filter((item) => HERO_STRIP_IDS.includes(item.id));
  const looped = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 mb-6">
      <div className="flex w-max items-center gap-2.5 px-3 animate-[hero-marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
        {looped.map((item, idx) => (
          <span
            key={`${item.id}-${idx}`}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono whitespace-nowrap ${ACCENT_DOT[item.accent]}`}
          >
            <TechIcon id={item.id} className="w-3.5 h-3.5" />
            <span>{item.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
