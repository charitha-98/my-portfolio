"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, Terminal, X } from "lucide-react";
import { CyberRoboAvatar } from "./cyber-robo-avatar";


interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const SUGGESTED_PROMPTS = [
  "Tell me about the AI & RAG project",
  "What is your web & mobile stack?",
  "How does Lecture Smart Notes work?",
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "System online. Ask me about Next.js web builds, Flutter mobile apps, RAG/Gemini AI workflows, or architecture details.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    const userMsg: Message = {
      id: `${Date.now()}-u`,
      role: "user",
      text: content,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });
      const data = await res.json();
      const assistantMsg: Message = {
        id: `${Date.now()}-a`,
        role: "assistant",
        text:
          data?.reply ||
          "Ask me about my web, mobile, or AI/ML projects and architecture.",
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          text: "Connection hiccup while answering—please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] rounded-2xl border border-cyan-400/25 bg-[#090d1a]/95 backdrop-blur-xl shadow-[0_0_45px_rgba(6,182,212,0.14),0_0_65px_rgba(139,92,246,0.14)] overflow-hidden flex flex-col max-h-[530px] text-slate-100"
          >
            {/* Cyber Header */}
            <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-violet-500/15">
              <div className="flex items-center gap-2.5">
                <CyberRoboAvatar speaking={loading} size="md" />
                <div>
                  <p className="text-xs font-mono font-semibold tracking-wider bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                    ROBO_AI // ASSISTANT
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {loading
                      ? "Speaking & thinking..."
                      : "Portfolio & Architecture Intelligence"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
              >
                <X className="w-10 h-10" />
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 text-sm"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed text-xs sm:text-sm ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-emerald-500/25 via-cyan-500/20 to-violet-500/25 border border-cyan-400/35 text-white"
                        : "bg-[#0e1428]/90 border border-white/10 text-slate-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-3.5 py-2.5 bg-[#0e1428]/90 border border-cyan-400/20 text-xs font-mono text-cyan-300 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 animate-pulse" />
                    <span>synthesizing response...</span>
                  </div>
                </div>
              )}

              {/* Suggested Prompt Chips */}
              {messages.length <= 2 && !loading && (
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-[11px] font-mono px-2.5 py-1.5 rounded-xl border border-white/10 bg-[#0e1428]/80 text-cyan-200 hover:border-cyan-400/45 hover:bg-cyan-500/10 transition-colors text-left cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cyber Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 bg-[#060913]/95 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about stack, RAG, or projects..."
                className="flex-1 bg-[#0e1428] border border-white/10 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="btn-cyber-primary p-2.5 rounded-xl text-white disabled:opacity-40 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        className="btn-cyber-primary ml-auto inline-flex items-center gap-2.5 p-2 rounded-full text-white shadow-xl hover:scale-[1.05] active:scale-[0.98] transition-transform cursor-pointer"
      >
        {open ? (
          <div className="inline-flex items-center gap-2 px-3 py-1.5">
            <X className="w-5 h-5" />
            <span className="text-xs font-mono font-semibold tracking-wide">
              Close AI
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center w-20 h-20 ">
            <CyberRoboAvatar speaking={true} size="md" />
          </div>
        )}
      </button>
    </div>
  );
}
