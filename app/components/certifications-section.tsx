"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, Maximize2, X } from "lucide-react";
import {
  CERTIFICATIONS,
  type CertificationItem,
} from "../data/certifications";

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="relative z-10 max-w-6xl mx-auto px-6 py-8 sm:py-10 scroll-mt-24"
    >
      <div className="space-y-2.5 mb-7">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Credentials
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Certifications &amp;{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Recognition
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className="group rounded-2xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md overflow-hidden flex flex-col hover:border-cyan-400/35 transition-all"
          >
            {/* Certificate Photo Frame */}
            <div className="relative aspect-[16/10] w-full bg-[#070a15] border-b border-white/10 overflow-hidden">
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Preview ${cert.title}`}
                  className="relative w-full h-full block cursor-zoom-in"
                >
                  <Image
                    src={cert.image}
                    alt={cert.imageAlt || cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#050711]/80 text-cyan-300 border border-cyan-400/30 opacity-90 group-hover:opacity-100">
                    <Maximize2 className="w-3 h-3" />
                    Preview
                  </span>
                </button>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500">
                  <Award className="w-8 h-8 text-cyan-400/60" />
                  <span className="text-[11px] font-mono">
                    Certificate preview
                  </span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-emerald-300">
                  <span>{cert.issuer}</span>
                  <span className="text-slate-400">
                    {cert.date}
                    {cert.expires ? ` · Exp ${cert.expires}` : ""}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-slate-400 break-all">
                    ID: {cert.credentialId}
                  </p>
                )}

                {cert.summary && (
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {cert.summary}
                  </p>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-emerald-300 transition-colors pt-2 border-t border-white/10"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeCert && activeCert.image && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 bg-[#050711]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-white/15 bg-[#0c1021] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <p className="text-xs sm:text-sm font-medium text-white truncate">
                {activeCert.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close preview"
                className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#050711]">
              <Image
                src={activeCert.image}
                alt={activeCert.imageAlt || activeCert.title}
                fill
                sizes="100vw"
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
