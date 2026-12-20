"use client";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { ARTICLES } from "./data/articles";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollBusTrace } from "./components/scroll-bus-trace";
import { Footer } from "./components/footer";
import { MobileBackToTop } from "./components/mobile-back-to-top";
import { SOCIAL_LINKS } from "./data/social-links";
import { Navbar } from "./components/navbar";
import { SkillsSection } from "./components/skills-section";
import { ProjectsSection } from "./components/projects-section";
import { ExperienceEducationSection } from "./components/experience-education-section";
import { CertificationsSection } from "./components/certifications-section";
import { ArticlesSection } from "./components/articles-section";
import{HeroStackStrip} from "./components/hero-stack-strip";
import{ContactSection} from "./components/contact-section";
import Image from "next/image";




import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Smartphone,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";


import { CyberAvatar } from "./components/cyber-avatar";
import { CyberAuroraBg } from "./components/cyber-aurora-bg";
import { TechMarqueeStrip } from "./components/tech-marquee-strip";
import { CvDownloadButton } from "./components/cv-download-button";
import { AiAssistantWidget } from "./components/ai-assistant-widget";

type Category = "ALL" | "AI" | "WEB" | "MOBILE";

interface Project {
  id: string;
  category: Exclude<Category, "ALL">;
  badge: string;
  title: string;
  description: string;
  architecture: string[];
  stack: string[];
  repoUrl: string;
}



const EXPERIENCE_ITEMS = [
  {
    period: "2025 – Present",
    role: "Full-Stack Web, Mobile & AI Developer",
    organization: "Freelance & Independent Builds",
    details:
      "Designing and shipping Next.js web apps, Flutter mobile clients, and RAG/Gemini AI assistants with end-to-end architecture and deployment.",
  },
  {
    period: "2024 – 2025",
    role: "Software & AI Systems Builder",
    organization: "Applied Projects & Prototyping",
    details:
      "Built document-grounded AI workflows, CMS-backed web platforms, and Supabase-powered data layers focused on reliability and speed.",
  },
];


const CERTIFICATIONS = [
  {
    title: "Full-Stack Web & Modern React / Next.js",
    issuer: "Technical Credential",
    year: "2025",
    credentialId: "ID: WEB-2025-01",
    url: "#",
  },
  {
    title: "Cross-Platform Mobile Development (Flutter)",
    issuer: "Technical Credential",
    year: "2025",
    credentialId: "ID: MOB-2025-02",
    url: "#",
  },
  {
    title: "Applied AI, LLMs & RAG Workflows",
    issuer: "Technical Credential",
    year: "2026",
    credentialId: "ID: AI-2026-03",
    url: "#",
  },
];

type SocialIconProps = { className?: string };

const GithubIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const XIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YoutubeIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);


export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<Category>("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  const email = "charithaeranga98@gmail.com";

  const handleCopyEmail = async () => {
  const email = "charithaeranga98@gmail.com"; // Replace with your actual email variable if already defined

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      // Fallback for HTTP / local Wi-Fi preview (e.g. 192.168.x.x)
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  } catch {
    // Fallback if clipboard permission is denied
    window.prompt("Copy email address:", email);
  }
};


  return (
    <div
      id="home"
      className="relative min-h-screen flex flex-col bg-cyber-mesh text-slate-100 selection:bg-cyan-400/30 selection:text-white"
    >
      <CyberAuroraBg />
      
      {/* Top Cyber Navbar */}
        <Navbar />
      
      <ScrollBusTrace />
      <div className="relative z-10">
        <HeroStackStrip/>
      </div>

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 py-14 space-y-4 sm:space-y-6">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] items-center gap-12 pt-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-violet-950/70 border border-violet-500/30 text-violet-200 shadow-inner">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Web · Mobile · AI/ML Developer</span>
            </div>

            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
                Full-Stack Web &bull; Flutter &bull; AI / Systems Security
            </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Charitha
          </span>
          </h1>


            <p className="text-sm sm:text-base text-slate-300/90 max-w-xl leading-relaxed">
              Crafting full-stack web applications with Next.js &amp; Supabase,
              cross-platform mobile experiences in Flutter, and practical AI
              solutions powered by Gemini API and RAG architectures.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="btn-cyber-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <CvDownloadButton />

              <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-10 h-10 rounded-xl bg-[#0c1021]/90 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:bg-cyan-500/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
              
            </div>
          </div>

          {/* Right Glowing Circular Avatar */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
  {/* Subtle background glow matching the frame */}
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-500/30 via-transparent to-emerald-500/30 blur-lg" />

  <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#050711] shadow-2xl">
    <Image
      src="/hero-portrait.png"
      alt="Charitha portrait"
      width={760}
      height={1013}
      priority
      className="h-auto w-full object-cover"
    />
  </div>
</div>
        </section>

        {/* About Me Section */}
        <section id="about" className="space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              Profile
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              About Me
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-6">
            <div className="rounded-2xl p-6 sm:p-7 bg-[#0c1021]/85 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                <UserCheck className="w-4 h-4" />
                <span>ENGINEERING MINDSET</span>
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                I am a multidisciplinary developer focused on turning complex
                ideas into fast, clean, and practical software across web,
                mobile, and AI. Whether architecting a Next.js + Supabase web
                application, shipping a Flutter mobile app, or building
                document-grounded RAG &amp; LLM assistants, I prioritize clear
                structure and real-world usability.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Alongside software engineering, I enjoy product branding,
                iterative prototyping, and continuous learning—bringing a
                builder&apos;s perspective from initial concept to production.
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-[#0c1021]/85 border border-white/10 flex flex-col justify-between gap-4">
              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-slate-400">LOCATION</span>
                  <span className="text-slate-100">Sri Lanka</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-slate-400">FOCUS</span>
                  <span className="text-cyan-300">Web · Mobile · AI</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-slate-400">STATUS</span>
                  <span className="text-emerald-400">● Open to Work</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
          <SkillsSection />


        {/* Projects Section */}
          <ProjectsSection />


        {/* Experience & Education Section */}
          <ExperienceEducationSection />


        {/* Certifications Section */}
          <CertificationsSection />


                {/* Articles Section */}
              <ArticlesSection />



        {/* Contact Section */}
          <ContactSection/>
      </main>

      <Footer email={email} />
      <MobileBackToTop />


      {/* Project Architecture Modal / Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#090d1a] border-l border-white/10 h-full p-6 sm:p-8 flex flex-col justify-between overflow-y-auto text-slate-100"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-mono text-cyan-300">
                    {selectedProject.badge} // #{selectedProject.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-violet-300">
                    System Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.architecture.map((point) => (
                      <li
                        key={point}
                        className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-200 leading-relaxed"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg bg-cyan-500/10 border border-cyan-400/20 text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber-primary w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AiAssistantWidget />
    </div>
  );
}
