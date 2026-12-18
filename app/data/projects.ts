export type ProjectCategory = "All" | "AI & RAG" | "Mobile" | "Systems Security" | "AI & Security";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  featured?: boolean;
}

const GITHUB_REPOS_URL = "https://github.com/charitha-98?tab=repositories";

export const PROJECTS: ProjectItem[] = [
  {
    id: "technova-rag",
    title: "TechNova RAG Retrieval-Augmented Generation",
    category: "AI & RAG",
    featured: true,
    summary:
      "Retrieval-Augmented Generation pipeline designed to ground LLM responses in retrieved knowledge sources and reduce unverified outputs.",
    highlights: [
      "Document retrieval & context grounding workflow",
      "Modular architecture suited for AI assistants and enterprise Q&A",
      "Published on GitHub under charitha-98",
    ],
    techStack: ["RAG", "LLM Pipeline", "Python", "Vector Search"],
    githubUrl:
      "https://github.com/charitha-98/TechNova-RAG-Retrieval-Augmented-Generation-Project",
  },
  {
    id: "finance-ai-assistant",
    title: "Finance AI Assistant",
    category: "AI & RAG",
    featured: true,
    summary:
      "Conversational personal finance tracker powered by Llama 3.3-70B via Groq API with natural-language expense logging and real-time balance updates.",
    highlights: [
      "Natural-language intent parsing with Llama 3.3-70B-Versatile (Groq LPU)",
      "Live Salary, Spent, and Remaining dashboard with high-contrast dark UI",
      "Persistent SQLite3 storage across sessions",
    ],
    techStack: ["Python 3", "Llama 3.3-70B", "Groq API", "Gradio", "SQLite3"],
    githubUrl: "https://github.com/charitha-98/AI-Finance-Assistant",
  },
  {
    id: "meal-planner-app",
    title: "Meal Planner App",
    category: "Mobile",
    summary:
      "Cross-platform Flutter application for weekly meal organization, ingredient-based recipe discovery, macro tracking, and auto-generated shopping lists.",
    highlights: [
      "Smart recipe search by ingredients, meal type, and dietary preferences",
      "Macro breakdown (calories, protein, fats, carbs) + auto shopping lists",
      "Favorites, Dark/Light mode, REST/JSON data, Shared Preferences & SQLite",
    ],
    techStack: ["Flutter v3.x", "Dart", "Provider", "SQLite", "REST API"],
    githubUrl: "https://github.com/charitha-98/Meal-Planner-App",
  },
  {
    id: "data-exfiltration-monitor",
    title: "Windows Host-Based Data Exfiltration Monitor",
    category: "Systems Security",
    featured: true,
    summary:
      "User-mode endpoint security monitor in Pure C correlating real-time file system edits with active TCP connections to audit cloud/browser uploads.",
    highlights: [
      "Async directory auditing via Win32 ReadDirectoryChangesW",
      "10s TCP polling (GetExtendedTcpTable) + process attribution (EnumProcessModules)",
      "SIEM-ready single-line forensic logs & NSSM Windows Service support",
    ],
    techStack: ["Pure C", "Win32 API", "MinGW-w64", "TCP Forensics", "NSSM"],
    githubUrl: "https://github.com/charitha-98/win32-network-activity-monitor",
  },
  {
    id: "anti-ransomware-blocker",
    title: "Windows Anti-Ransomware Behavioral Blocker",
    category: "Systems Security",
    summary:
      "Behavioral endpoint defense prototype in Pure C that detects rapid bulk file mutations and terminates malicious processes before full encryption.",
    highlights: [
      "Real-time monitoring with ReadDirectoryChangesW + sliding time-window tracker",
      "Auto-mitigation via TerminateProcess on >3 edits within 2 seconds",
      "Includes benign XOR ransomware_simulator.exe PoC for live verification",
    ],
    techStack: ["Pure C", "Behavioral Analysis", "Win32 API", "GCC / MinGW-w64"],
    githubUrl: "https://github.com/charitha-98/windows-ransomware-behavioral-blocker",
  },
  {
    id: "llm-redteam-playground",
  title: "LLM Red-Teaming & Guardrails Playground",
  category: "AI & Security",
  summary:
    "Side-by-side AI security sandbox comparing a vulnerable assistant against a 3-layer guardrailed pipeline with live homoglyph, Base64, URL-encoding, and Markdown exfiltration telemetry.",
  techStack: [
    "Next.js 16.5",
    "Turbopack",
    "TypeScript",
    "Gemini 2.5 Flash",
    "node:test",
  ],
  highlights: [
    "3-layer defense: input sanitization, XML delimiter isolation, and output canary scanning",
    "4-level API hardening (400, 413, 415, 429) with Retry-After cooldown UI",
    "Single-source-of-truth presets in lib/attacks.ts with 11/11 guardrail unit tests",
  ],
  githubUrl: "https://github.com/charitha-98/llm-redteam-playground",
  
  },
];
