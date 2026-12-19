"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Shield, Sparkles, Smartphone } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/projects";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & RAG",
  "Mobile",
  "Systems Security",
  "AI & Security"
];

function CategoryIcon({ category }: { category: ProjectItem["category"] }) {
  if (category === "AI & RAG") return <Sparkles className="w-3.5 h-3.5" />;
  if (category === "Mobile") return <Smartphone className="w-3.5 h-3.5" />;
  return <Shield className="w-3.5 h-3.5" />;
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative z-10 py-8 sm:py-10 scroll-mt-24">

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
            Selected Builds
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Projects &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Architecture
            </span>
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Production prototypes across RAG pipelines, LLM tooling, Flutter
            apps, and user-mode Windows endpoint security.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  active
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/45"
                    : "bg-white/5 text-slate-300 border border-white/10 hover:border-cyan-400/30"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md p-6 flex flex-col justify-between gap-5 hover:border-cyan-400/35 transition-all"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                  <CategoryIcon category={project.category} />
                  <span>{project.category}</span>
                </span>
                {project.featured && (
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/30">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold text-white leading-snug">
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {project.summary}
              </p>

              <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-slate-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-emerald-300 transition-colors"
              >
                <span>Inspect on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
