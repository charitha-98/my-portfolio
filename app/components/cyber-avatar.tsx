"use client";

import React from "react";
import { Cpu } from "lucide-react";

export function CyberAvatar() {
  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Ambient Cyber Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-violet-600/25 blur-2xl"
      />

      {/* Main Processor PCB Module */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-[#080c19]/90 border border-cyan-400/25 shadow-[0_0_40px_rgba(16,185,129,0.12),0_0_60px_rgba(139,92,246,0.14)] overflow-hidden flex items-center justify-center">
        {/* PCB Bus Traces & Animated Current Pulses */}
        <svg
          viewBox="0 0 288 288"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="busCurrentCyan"
              x1="0"
              y1="0"
              x2="288"
              y2="288"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>

          {/* Base Static Traces (Top, Bottom, Left, Right Bus Lanes) */}
          <g stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Top traces */}
            <path d="M112 96V56L132 36V18" />
            <path d="M144 96V22" />
            <path d="M176 96V56L156 36V18" />

            {/* Bottom traces */}
            <path d="M112 192V232L132 252V270" />
            <path d="M144 192V266" />
            <path d="M176 192V232L156 252V270" />

            {/* Left traces */}
            <path d="M96 112H56L36 132H18" />
            <path d="M96 144H22" />
            <path d="M96 176H56L36 156H18" />

            {/* Right traces */}
            <path d="M192 112H232L252 132H270" />
            <path d="M192 144H266" />
            <path d="M192 176H232L252 156H270" />
          </g>

          {/* Animated Current Signals Flowing Along Traces */}
          <g
            stroke="url(#busCurrentCyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="processor-trace-signal"
          >
            <path d="M112 96V56L132 36V18" />
            <path d="M176 96V56L156 36V18" />
            <path d="M112 192V232L132 252V270" />
            <path d="M176 192V232L156 252V270" />
            <path d="M96 112H56L36 132H18" />
            <path d="M96 176H56L36 156H18" />
            <path d="M192 112H232L252 132H270" />
            <path d="M192 176H232L252 156H270" />
          </g>

          {/* Center Bus Current Lines */}
          <g
            stroke="#22d3ee"
            strokeWidth="2"
            strokeLinecap="round"
            className="processor-trace-signal-slow"
          >
            <path d="M144 96V22" />
            <path d="M144 192V266" />
            <path d="M96 144H22" />
            <path d="M192 144H266" />
          </g>

          {/* Outer Terminal Nodes */}
          <g fill="#080c19" stroke="#34d399" strokeWidth="1.6">
            <circle cx="132" cy="18" r="3" />
            <circle cx="144" cy="22" r="3" />
            <circle cx="156" cy="18" r="3" />
            <circle cx="18" cy="132" r="3" />
            <circle cx="22" cy="144" r="3" />
            <circle cx="18" cy="156" r="3" />
          </g>
          <g fill="#080c19" stroke="#a78bfa" strokeWidth="1.6">
            <circle cx="270" cy="132" r="3" />
            <circle cx="266" cy="144" r="3" />
            <circle cx="270" cy="156" r="3" />
            <circle cx="132" cy="270" r="3" />
            <circle cx="144" cy="266" r="3" />
            <circle cx="156" cy="270" r="3" />
          </g>

          {/* Pulsing Core Ring */}
          <rect
            x="92"
            y="92"
            width="104"
            height="104"
            rx="22"
            stroke="url(#busCurrentCyan)"
            strokeWidth="1.8"
            className="processor-core-glow"
          />
        </svg>

        {/* Central Processor Core */}
        <div className="relative z-10 w-24 h-24 rounded-2xl bg-[#050814]/95 border border-cyan-300/35 shadow-[0_0_28px_rgba(34,211,238,0.28)] flex flex-col items-center justify-center gap-1.5">
          <Cpu className="w-8 h-8 text-cyan-300 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent font-semibold">
            CORE ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}
