"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";

interface TimelineEntry {
  roleOrTitle: string;
  organization: string;
  period: string;
  summary: string;
  highlights?: string[];
}

const EXPERIENCE_ITEMS: TimelineEntry[] = [
  {
    roleOrTitle: "Software Developer",
    organization: "SeekersCloud (Pvt) Ltd",
    period: " 2022 - 2026",
    summary:
      "Worked as a Software Developer for approximately 3 years, contributing to full-stack feature development, backend integrations, and production software maintenance.",
    highlights: [
      "Full-stack web & software engineering",
      "Production debugging & system reliability",
      "Team collaboration across client deliverables",
    ],
  },
  {
    roleOrTitle: "Full-Stack Web, Mobile & AI Developer",
    organization: "Freelance & Independent Builds",
    period: "Present",
    summary:
      "Building responsive web applications with Next.js, Supabase, and Sanity CMS, cross-platform mobile apps with Flutter, and grounded AI/RAG assistants using the Gemini API.",
    highlights: [
      "Next.js App Router & Tailwind UI systems",
      "Gemini API & RAG document pipelines",
      "Flutter mobile apps & Play Store workflows",
    ],
  },
  {
    roleOrTitle: "Brand & Digital Product Builder",
    organization: "Independent Ventures & Client Work",
    period: "2026 – Present",
    summary:
      "Combining software engineering with UI/UX prototyping, brand identity design, and practical digital workflows from early concept to working release.",
    highlights: [
      "End-to-end prototyping & iterative UI refinement",
      "Clean component architecture & deployment",
    ],
  },
];

const EDUCATION_ITEMS: TimelineEntry[] = [
  {
    roleOrTitle: "Bachelor's degree, Reading Information Technology",
    organization: "University of Colombo School of Computing",
    period: "Oct 2024 – Dec 2028",
    summary:
      "Undergraduate studies focused on Information Technology and software engineering foundations.",
    highlights: ["Skills: Engineering"],
  },
  {
    roleOrTitle: "Bachelor of Business Administration - BBA International Business",
    organization: "University of Colombo",
    period: "Jan 2019 – Dec 2023",
    summary:
      "Academic foundation in business administration and international business.",
  },
  {
    roleOrTitle: "Diploma in Cyber Security and Ethical Hacking, Information Technology",
    organization: "SITC Campus",
    period: "Feb 2023 – Jul 2023",
    summary:
      "Focused training in cyber security fundamentals, ethical hacking, and information technology.",
    highlights: ["Grade: A"],
  },
  {
    roleOrTitle: "G.C.E. Advanced Level (A/L)",
    organization: "Sri Lanka",
    period: "Completed",
    summary:
      "Completed Advanced Level studies in Sri Lanka with structured analytical and problem-solving foundations.",
  },
  {
    roleOrTitle: "G.C.E. Ordinary Level (O/L)",
    organization: "Sri Lanka",
    period: "Completed",
    summary:
      "Completed Ordinary Level examinations in Sri Lanka building core academic fundamentals.",
  },
];

function EntryColumn({
  heading,
  icon: Icon,
  items,
  accentClass,
}: {
  heading: string;
  icon: React.ComponentType<{ className?: string }>;
  items: TimelineEntry[];
  accentClass: string;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span
          className={`w-9 h-9 rounded-xl border flex items-center justify-center ${accentClass}`}
        >
          <Icon className="w-4 h-4" />
        </span>
        <h3 className="text-lg font-semibold text-white">{heading}</h3>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={`${item.roleOrTitle}-${item.organization}`}
            className="rounded-2xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md p-5 hover:border-cyan-400/35 transition-colors space-y-2.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-sm sm:text-base font-semibold text-white">
                {item.roleOrTitle}
              </h4>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                {item.period}
              </span>
            </div>

            <p className="text-xs font-mono text-emerald-300/90">
              {item.organization}
            </p>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {item.summary}
            </p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="pt-1 space-y-1 text-xs text-slate-300/90">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="relative z-10 max-w-6xl mx-auto px-6 py-8 sm:py-10 scroll-mt-24"
    >
      <div className="space-y-3 mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Background
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Experience &amp;{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Education
          </span>
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">
          Practical engineering work across web, mobile, and AI alongside my
          academic foundation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <EntryColumn
          heading="Experience"
          icon={Briefcase}
          items={EXPERIENCE_ITEMS}
          accentClass="text-emerald-400 border-emerald-400/25 bg-emerald-500/10"
        />
        <EntryColumn
          heading="Education"
          icon={GraduationCap}
          items={EDUCATION_ITEMS}
          accentClass="text-cyan-300 border-cyan-400/25 bg-cyan-500/10"
        />
      </div>
    </section>
  );
}
