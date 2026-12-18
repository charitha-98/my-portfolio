"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Clock, X } from "lucide-react";
import { ARTICLES, type ArticleItem } from "../data/articles";

export function ArticlesSection() {
  const [selected, setSelected] = useState<ArticleItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const articles = Array.isArray(ARTICLES) ? ARTICLES : [];
  const selectedSections = Array.isArray(selected?.sections)
    ? selected.sections
    : [];
  const selectedLegacyContent = Array.isArray(
    (selected as (ArticleItem & { content?: string[] }) | null)?.content
  )
    ? (selected as ArticleItem & { content?: string[] }).content ?? []
    : [];

  return (
    <section
      id="articles"
      className="relative z-10 max-w-6xl mx-auto px-6 py-8 sm:py-10 scroll-mt-24"
    >
      <div className="space-y-2.5 mb-7">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
          Engineering Notes
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Technical{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Articles
          </span>
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">
          Architecture notes and lessons learned across RAG systems, endpoint
          monitoring, and full-stack delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((article) => {
          const tags = Array.isArray(article.tags) ? article.tags : [];
          return (
            <article
              key={article.slug}
              className="rounded-2xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/35 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-emerald-300/90 bg-white/5 px-2 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-[#050711]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0c1021] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono text-cyan-300">
                  {selected.category} · {selected.publishedAt} ·{" "}
                  {selected.readTime}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedSections.length > 0 ? (
              selectedSections.map((section, idx) => {
                const paragraphs = Array.isArray(section.body)
                  ? section.body
                  : [];
                return (
                  <div
                    key={`${section.heading}-${idx}`}
                    className="space-y-3"
                  >
                    <h4 className="text-base font-semibold text-emerald-300">
                      {section.heading}
                    </h4>
                    {paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={`${idx}-${pIdx}`}
                        className="text-sm text-slate-300 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.code?.snippet && (
                      <pre className="rounded-xl bg-[#050711] border border-white/10 p-4 overflow-x-auto text-xs font-mono text-cyan-200">
                        <code>{section.code.snippet}</code>
                      </pre>
                    )}
                  </div>
                );
              })
            ) : selectedLegacyContent.length > 0 ? (
              <div className="space-y-3">
                {selectedLegacyContent.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                {selected.excerpt || "Full article content coming soon."}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
