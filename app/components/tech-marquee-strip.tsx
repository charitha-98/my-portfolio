"use client";

import React from "react";

interface LogoEntry {
  name: string;
  renderLogo: () => React.ReactNode;
}

const TECH_LOGOS: LogoEntry[] = [
  {
    name: "Next.js",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle
          cx="16"
          cy="16"
          r="14.5"
          fill="#0B0F1E"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path
          d="M11.5 21.5V10.5L21.8 23.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 10.5V18.5"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "React",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="4.7"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="4.7"
          transform="rotate(60 16 16)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="4.7"
          transform="rotate(120 16 16)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
        <path
          d="M8.5 16.5H16.5M12.5 16.5V25.5"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M23.5 17.6C23.5 16.5 22.3 15.9 20.9 15.9C19.5 15.9 18.5 16.6 18.5 17.8C18.5 19 19.6 19.5 21.1 20C22.7 20.5 23.8 21.1 23.8 22.6C23.8 24.1 22.4 25.1 20.6 25.1C18.9 25.1 17.8 24.3 17.6 23"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M16 8.5C12.3 8.5 10 10.35 9.1 14.05C10.5 12.18 12.13 11.48 14 11.95C15.07 12.22 15.83 13 16.67 13.85C18.03 15.23 19.6 16.82 23 16.82C26.7 16.82 29 14.97 29.9 11.27C28.5 13.14 26.87 13.84 25 13.37C23.93 13.1 23.17 12.32 22.33 11.47C20.97 10.09 19.4 8.5 16 8.5ZM9.1 16.82C5.4 16.82 3.1 18.67 2.2 22.37C3.6 20.5 5.23 19.8 7.1 20.27C8.17 20.54 8.93 21.32 9.77 22.17C11.13 23.55 12.7 25.14 16.1 25.14C19.8 25.14 22.1 23.29 23 19.59C21.6 21.46 19.97 22.16 18.1 21.69C17.03 21.42 16.27 20.64 15.43 19.79C14.07 18.41 12.5 16.82 9.1 16.82Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: "Flutter",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M19.6 4L7.5 16.1L11.2 19.8L27 4H19.6Z" fill="#54C5F8" />
        <path
          d="M19.6 15.2L13.1 21.7L19.6 28H27L20.5 21.5L27 15.2H19.6Z"
          fill="#01579B"
        />
        <path
          d="M13.1 21.7L16.8 25.4L20.5 21.7L16.8 18L13.1 21.7Z"
          fill="#29B6F6"
        />
      </svg>
    ),
  },
  {
    name: "Dart",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M9.5 6.5L22.5 11.5L26.5 22.5L13.5 17.5L9.5 6.5Z" fill="#00D2B8" />
        <path
          d="M13.5 17.5L26.5 22.5L22.5 26.5H12.5L9.5 23.5V13.5L13.5 17.5Z"
          fill="#0175C2"
        />
      </svg>
    ),
  },
  {
    name: "Gemini",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <defs>
          <linearGradient
            id="geminiSparkGrad"
            x1="4"
            y1="4"
            x2="28"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <path
          d="M16 3C16 10.6 21.4 16 29 16C21.4 16 16 21.4 16 29C16 21.4 10.6 16 3 16C10.6 16 16 10.6 16 3Z"
          fill="url(#geminiSparkGrad)"
        />
      </svg>
    ),
  },
  {
    name: "Supabase",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M17.6 27.6C16.9 28.5 15.5 28 15.5 26.9V18.8H7.2C6.1 18.8 5.5 17.5 6.2 16.6L14.4 4.4C15.1 3.5 16.5 4 16.5 5.1V13.2H24.8C25.9 13.2 26.5 14.5 25.8 15.4L17.6 27.6Z"
          fill="#3ECF8E"
        />
      </svg>
    ),
  },
  {
    name: "Sanity",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#F03E2F" />
        <path
          d="M20.5 11.5C19.6 10.6 18.1 10.2 16.4 10.2C13.6 10.2 11.8 11.6 11.8 13.5C11.8 15.5 13.7 16.2 16.5 16.8C19.3 17.4 21.2 18.2 21.2 20.5C21.2 22.6 19.1 24 16.1 24C13.8 24 11.9 23.2 10.8 21.9"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Python",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M15.8 5C11.7 5 12 7.2 12 7.2V9.5H16V10.2H9.6C9.6 10.2 5.5 9.7 5.5 15.2C5.5 20.7 9.1 20.5 9.1 20.5H11.2V17.9C11.2 17.9 11.1 14.4 14.6 14.4H20.4C20.4 14.4 23.7 14.5 23.7 11.3V7.6C23.7 7.6 24.2 5 15.8 5ZM13.5 7.2C14.1 7.2 14.6 7.7 14.6 8.3C14.6 8.9 14.1 9.4 13.5 9.4C12.9 9.4 12.4 8.9 12.4 8.3C12.4 7.7 12.9 7.2 13.5 7.2Z"
          fill="#3776AB"
        />
        <path
          d="M16.2 27C20.3 27 20 24.8 20 24.8V22.5H16V21.8H22.4C22.4 21.8 26.5 22.3 26.5 16.8C26.5 11.3 22.9 11.5 22.9 11.5H20.8V14.1C20.8 14.1 20.9 17.6 17.4 17.6H11.6C11.6 17.6 8.3 17.5 8.3 20.7V24.4C8.3 24.4 7.8 27 16.2 27ZM18.5 24.8C17.9 24.8 17.4 24.3 17.4 23.7C17.4 23.1 17.9 22.6 18.5 22.6C19.1 22.6 19.6 23.1 19.6 23.7C19.6 24.3 19.1 24.8 18.5 24.8Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
];

function LogoItem({ entry }: { entry: LogoEntry }) {
  return (
    <div
      title={entry.name}
      aria-label={entry.name}
      className="flex items-center justify-center shrink-0 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
    >
      {entry.renderLogo()}
    </div>
  );
}

export function TechMarqueeStrip() {
  const repeatedSets = [0, 1, 2, 3];

  return (
    <div className="tech-marquee-wrap relative w-full max-w-none overflow-hidden bg-transparent py-3.5 select-none">
      <div className="tech-marquee-track">
        {repeatedSets.map((setIdx) => (
          <div
            key={`logo-set-${setIdx}`}
            className="flex flex-nowrap items-center gap-7 pr-7 shrink-0"
            aria-hidden={setIdx > 0}
          >
            {TECH_LOGOS.map((entry, idx) => (
              <LogoItem
                key={`s${setIdx}-${entry.name}-${idx}`}
                entry={entry}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
