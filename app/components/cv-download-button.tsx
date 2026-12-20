"use client";

import React, { useState } from "react";
import { Download, FileText, Printer, X } from "lucide-react";

interface CvDownloadButtonProps {
  cvPath?: string;
  variant?: "primary" | "secondary" | "compact";
}

export function CvDownloadButton({
  cvPath = "/Charitha Eranga - CV.pdf",
  variant = "secondary",
}: CvDownloadButtonProps) {
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const handleDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      const res = await fetch(cvPath, { method: "HEAD" });
      if (!res.ok) {
        // If public/cv.pdf hasn't been added yet, open clean printable CV modal
        e.preventDefault();
        setFallbackOpen(true);
      }
    } catch {
      e.preventDefault();
      setFallbackOpen(true);
    }
  };

  const buttonClasses =
    variant === "primary"
      ? "btn-cyber-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all cursor-pointer"
      : variant === "compact"
      ? "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono border border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
      : "inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#13172a]/90 border border-white/10 text-slate-100 hover:border-cyan-400/40 hover:bg-[#1a203a] transition-all cursor-pointer";

  return (
    <>
      <a
        href={cvPath}
        download="Developer_CV.pdf"
        onClick={handleDownloadClick}
        className={buttonClasses}
      >
        <Download className="w-4 h-4 text-cyan-300" />
        <span>Download CV</span>
      </a>

      {/* Fallback Printable CV Modal (when public/cv.pdf is not uploaded yet) */}
      {fallbackOpen && (
        <div
          onClick={() => setFallbackOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#090d1a] text-slate-100 p-6 sm:p-8 space-y-6 shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                <FileText className="w-4 h-4" />
                <span>CV SNAPSHOT // SAVE AS PDF</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFallbackOpen(false)}
                  aria-label="Close CV Preview"
                  className="p-1.5 rounded-lg border border-white/10 hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Full-Stack Web, Mobile &amp; AI/ML Developer
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Next.js · TypeScript · Flutter · Gemini API · RAG · Supabase
                </p>
              </div>

              <p className="text-slate-300 leading-relaxed">
                Add your finalized PDF file at{" "}
                <code className="text-cyan-300">public/cv.pdf</code> so visitors
                download your exact CV file directly, or click{" "}
                <strong>Print / Save PDF</strong> above to save this summary as a
                PDF right now.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <p className="text-xs font-mono text-emerald-400">
                    CORE DOMAINS
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Full-Stack Web Apps (Next.js, Sanity, Supabase), Flutter
                    Mobile Apps, and RAG/LLM AI Systems.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <p className="text-xs font-mono text-violet-400">
                    KEY PROJECTS
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Smart AI Assistant &amp; Support Hub, Culinary &amp;
                    Nutrition Web Platform, Lecture Smart Notes (Flutter).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
