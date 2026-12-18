"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";

const DIRECT_EMAIL = "charitha@example.com"; // ඔයාගේ real email එකට මාරු කරන්න

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        window.isSecureContext
      ) {
        await navigator.clipboard.writeText(DIRECT_EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = DIRECT_EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email address:", DIRECT_EMAIL);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    setFallbackHref(null);

    const draftMailto = `mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, company }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setFeedback(data?.error || "Could not send message.");
        setFallbackHref(
          typeof data?.fallbackMailto === "string" ? data.fallbackMailto : draftMailto
        );
        return;
      }

      setStatus("sent");
      setFeedback("Message sent! I will get back to you soon.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending email.");
      setFallbackHref(draftMailto);
    }
  };

  return (
    <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 py-8 sm:py-10 scroll-mt-24">
      <div className="rounded-2xl border border-white/10 bg-[#0c1021]/80 backdrop-blur-md p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
              Get In Touch
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Start a{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Conversation
              </span>
            </h2>
            <p className="text-sm text-slate-400">
              Open for full-stack Next.js builds, Flutter apps, RAG systems, and security reviews.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={`mailto:${DIRECT_EMAIL}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-cyan-300 hover:border-cyan-400/45 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>{DIRECT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-200 hover:border-emerald-400/45 hover:text-emerald-300 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60"
            />
          </div>

          <input
            type="text"
            placeholder="Subject (e.g., RAG Assistant, Flutter App, Security Audit)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60"
          />

          <textarea
            required
            rows={4}
            placeholder="Tell me about your project scope, timeline, or goals..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60"
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 text-[#050711] hover:opacity-95 disabled:opacity-60 transition-all cursor-pointer"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Email</span>
                </>
              )}
            </button>

            {status === "sent" && (
              <p className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>{feedback}</span>
              </p>
            )}

            {status === "error" && (
              <div className="flex flex-wrap items-center gap-3 text-xs text-rose-300">
                <span>{feedback}</span>
                {fallbackHref && (
                  <a
                    href={fallbackHref}
                    className="underline text-cyan-300 hover:text-emerald-300"
                  >
                    Open mail app instead
                  </a>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
