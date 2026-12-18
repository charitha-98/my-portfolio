"use client";

import React from "react";
import {
  Bot,
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { TECH_STACK, type TechItem } from "../data/tech-stack";

function TechIcon({ id }: { id: TechItem["id"] }) {
  switch (id) {
    case "nextjs":
      return <Layers className="w-4 h-4" />;
    case "typescript":
      return <FileCode2 className="w-4 h-4" />;
    case "tailwind":
      return <Braces className="w-4 h-4" />;
    case "supabase":
    case "sqlite":
      return <Database className="w-4 h-4" />;
    case "sanity":
      return <Workflow className="w-4 h-4" />;
    case "gemini":
      return <Sparkles className="w-4 h-4" />;
    case "groq":
      return <Bot className="w-4 h-4" />;
    case "rag":
      return <Cpu className="w-4 h-4" />;
    case "python":
      return <Terminal className="w-4 h-4" />;
    case "flutter":
    case "dart":
      return <Smartphone className="w-4 h-4" />;
    case "c-win32":
    case "mingw":
      return <ShieldCheck className="w-4 h-4" />;
    case "github":
    default:
      return <GitBranch className="w-4 h-4" />;
  }
}

const ACCENT_STYLES: Record<TechItem["accent"], string> = {
  cyan: "text-cyan-300 bg-cyan-500/10 border-cyan-400/25",
  emerald: "text-emerald-300 bg-emerald-500/10 border-emerald-400/25",
  violet: "text-violet-300 bg-violet-500/10 border-violet-400/25",
  amber: "text-amber-300 bg-amber-500/10 border-amber-400/25",
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-8 sm:py-10">
      <div className="space-y-2.5 mb-7">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Core Technical Stack
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Tools &amp;{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Runtime Layers
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECH_STACK.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md p-4 flex items-start gap-3.5 hover:border-cyan-400/35 transition-all"
          >
            <div
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${ACCENT_STYLES[item.accent]}`}
            >
              <TechIcon id={item.id} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white truncate">
                  {item.name}
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
              <span className="inline-block mt-2 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                {item.group}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
