export type TechGroup = "Web & Backend" | "AI & RAG" | "Mobile" | "Systems & Security";

export interface TechItem {
  id: string;
  name: string;
  group: TechGroup;
  detail: string;
  accent: "emerald" | "cyan" | "violet" | "amber";
}

export const TECH_STACK: TechItem[] = [
  { id: "nextjs", name: "Next.js (App Router)", group: "Web & Backend", detail: "SSR, Route Handlers, Turbopack", accent: "cyan" },
  { id: "typescript", name: "TypeScript", group: "Web & Backend", detail: "Strict types & API contracts", accent: "cyan" },
  { id: "tailwind", name: "Tailwind CSS v4", group: "Web & Backend", detail: "Cyber-Dark UI & glassmorphism", accent: "emerald" },
  { id: "supabase", name: "Supabase", group: "Web & Backend", detail: "Auth, Postgres & storage", accent: "emerald" },
  { id: "sanity", name: "Sanity CMS", group: "Web & Backend", detail: "Structured content schemas", accent: "violet" },

  { id: "gemini", name: "Gemini API", group: "AI & RAG", detail: "Multimodal & support assistants", accent: "violet" },
  { id: "groq", name: "Groq / Llama 3.3", group: "AI & RAG", detail: "Low-latency finance NLP", accent: "violet" },
  { id: "rag", name: "RAG Pipelines", group: "AI & RAG", detail: "PDF/TXT grounding & guardrails", accent: "cyan" },
  { id: "python", name: "Python 3", group: "AI & RAG", detail: "AI workflows & SQLite tooling", accent: "emerald" },

  { id: "flutter", name: "Flutter v3.x", group: "Mobile", detail: "Cross-platform UI & releases", accent: "cyan" },
  { id: "dart", name: "Dart & Provider", group: "Mobile", detail: "State & meal-planner logic", accent: "emerald" },
  { id: "sqlite", name: "SQLite / Prefs", group: "Mobile", detail: "Offline-first local persistence", accent: "amber" },

  { id: "c-win32", name: "Pure C & Win32 API", group: "Systems & Security", detail: "ReadDirectoryChangesW & TCP hooks", accent: "amber" },
  { id: "mingw", name: "MinGW-w64 & NSSM", group: "Systems & Security", detail: "Service builds & forensic logs", accent: "amber" },
  { id: "github", name: "Git & GitHub", group: "Systems & Security", detail: "charitha-98 repos & QA suites", accent: "cyan" },
];
