import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { ARTICLES } from "../../data/articles";
import { Navbar } from "../../components/navbar";
import { Footer } from "../../components/footer";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050711] text-slate-100">
      <Navbar />

      <main className="relative z-10 flex-1 max-w-3xl w-full mx-auto px-6 py-10 sm:py-14 space-y-8">
        <Link
          href="/#articles"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>

        <header className="space-y-4 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-emerald-300 uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{article.category}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
            <span className="text-slate-500">{article.publishedAt}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <article className="space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed">
          {article.sections.map((section) => (
  <div key={section.heading} className="space-y-3">
    <h4 className="text-base font-semibold text-emerald-300">
      {section.heading}
    </h4>
    {section.body.map((paragraph) => (
      <p key={paragraph} className="text-sm text-slate-300 leading-relaxed">
        {paragraph}
      </p>
    ))}
    {section.code && (
      <pre className="rounded-xl bg-[#050711] border border-white/10 p-4 overflow-x-auto text-xs font-mono text-cyan-200">
        <code>{section.code.snippet}</code>
      </pre>
    )}
  </div>
))}

        </article>
      </main>

      <Footer />
    </div>
  );
}
