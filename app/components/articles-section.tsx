"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { ARTICLES } from "../data/articles";

export function ArticlesSection() {
  const articles = Array.isArray(ARTICLES) ? ARTICLES : [];

  return (
    <section
      id="articles"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 overflow-x-clip px-6 py-8 sm:py-10"
    >
      <div className="mb-7 space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          Engineering Notes
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Technical{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Articles
          </span>
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          Architecture notes, AI QA reports, and lessons learned across RAG
          systems, endpoint monitoring, and full-stack delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {articles.map((article) => {
          const tags = Array.isArray(article.tags) ? article.tags : [];
          return (
            <article
              key={article.slug}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1021]/80 p-5 backdrop-blur-md transition-all hover:border-cyan-400/35"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug text-white">
                  {article.title}
                </h3>

                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {article.excerpt}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-2">
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-emerald-300/90"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-emerald-300"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read article</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
