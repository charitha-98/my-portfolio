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
import type { TechItem } from "../data/tech-stack";

interface TechIconProps {
  id: TechItem["id"];
  className?: string;
}

export function TechIcon({ id, className = "w-4 h-4" }: TechIconProps) {
  switch (id) {
    case "nextjs":
      return <Layers className={className} />;
    case "typescript":
      return <FileCode2 className={className} />;
    case "tailwind":
      return <Braces className={className} />;
    case "supabase":
    case "sqlite":
      return <Database className={className} />;
    case "sanity":
      return <Workflow className={className} />;
    case "gemini":
      return <Sparkles className={className} />;
    case "groq":
      return <Bot className={className} />;
    case "rag":
      return <Cpu className={className} />;
    case "python":
      return <Terminal className={className} />;
    case "flutter":
    case "dart":
      return <Smartphone className={className} />;
    case "c-win32":
    case "mingw":
      return <ShieldCheck className={className} />;
    case "github":
    default:
      return <GitBranch className={className} />;
  }
}
