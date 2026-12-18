"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SOCIAL_LINKS } from "../data/social-links";

const NAV_LINKS = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Experience & Edu", href: "/#experience", id: "experience" },
  { label: "Certifications", href: "/#certifications", id: "certifications" },
  { label: "Articles", href: "/#articles", id: "articles" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const manualLockRef = useRef<{ id: string; until: number } | null>(null);

  const github = SOCIAL_LINKS.find((item) => item.name === "GitHub");

  useEffect(() => {
    const getSections = () =>
      NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
        (el): el is HTMLElement => el !== null
      );

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;

      if (manualLockRef.current) {
        if (Date.now() < manualLockRef.current.until) {
          setActiveSection(manualLockRef.current.id);
          return;
        }
        manualLockRef.current = null;
      }

      const sections = getSections();
      if (sections.length === 0) return;

      // Page bottom reached -> highlight last section (e.g., Contact)
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const triggerY = 120; // Sticky navbar height + breathing room
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = section.id;
        } else {
          break;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleCompute = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();

    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute, { passive: true });

    const observer = new IntersectionObserver(scheduleCompute, {
      rootMargin: "-80px 0px -55% 0px",
      threshold: 0,
    });
    getSections().forEach((section) => observer.observe(section));

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    if (href.startsWith("/#")) {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        setActiveSection(id);
        manualLockRef.current = { id, until: Date.now() + 900 };
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setMobileMenuOpen(false);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050711]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={() => {
            manualLockRef.current = null;
            setActiveSection("about");
          }}
          className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent shrink-0"
        >
          CyberStack
        </a>

        <nav className="hidden md:flex items-center gap-1.5 text-xs lg:text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? "text-cyan-300 bg-cyan-500/10 border border-cyan-400/35"
                    : "text-slate-300 hover:text-cyan-300 border border-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-slate-200 hover:border-cyan-400/45 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
            >
              <github.Icon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:border-cyan-400/40 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050711]/95 backdrop-blur-xl px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-1.5 text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? "text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 font-medium"
                      : "text-slate-300 hover:text-cyan-300"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-slate-200 hover:border-cyan-400/45 hover:text-cyan-300 transition-all mt-2"
            >
              <github.Icon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
