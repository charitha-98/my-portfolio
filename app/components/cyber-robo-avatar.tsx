"use client";

import React from "react";

interface CyberRoboAvatarProps {
  speaking?: boolean;
  size?: "sm" | "md";
}

export function CyberRoboAvatar({
  speaking = false,
  size = "md",
}: CyberRoboAvatarProps) {
  const dimensions = size === "md" ? "w-13 h-13" : "w-6 h-6";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 select-none`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="roboShellGrad"
          x1="4"
          y1="6"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      {/* Antenna */}
      <line
        x1="18"
        y1="3"
        x2="18"
        y2="8"
        stroke="url(#roboShellGrad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="18"
        cy="3"
        r="2.2"
        fill="#34d399"
        className={speaking ? "animate-ping" : ""}
      />
      <circle cx="18" cy="3" r="1.8" fill="#67e8f9" />

      {/* Robot Head */}
      <rect
        x="6"
        y="8"
        width="24"
        height="20"
        rx="7"
        fill="#090d1a"
        stroke="url(#roboShellGrad)"
        strokeWidth="1.8"
      />

      {/* Side Ear Sensors */}
      <rect
        x="3.2"
        y="14.5"
        width="2.2"
        height="7"
        rx="1.1"
        fill="#22d3ee"
        opacity="0.85"
      />
      <rect
        x="30.6"
        y="14.5"
        width="2.2"
        height="7"
        rx="1.1"
        fill="#a78bfa"
        opacity="0.85"
      />

      {/* Visor Screen */}
      <rect
        x="9.2"
        y="11.5"
        width="17.6"
        height="13"
        rx="4.2"
        fill="#050711"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.9"
      />

      {/* Eyes (blink naturally, brighten when speaking) */}
      <ellipse
        cx="14.2"
        cy="16.5"
        rx="2"
        ry={speaking ? "2.4" : "2.1"}
        fill="#34d399"
        className="origin-center transition-all duration-150"
      />
      <ellipse
        cx="21.8"
        cy="16.5"
        rx="2"
        ry={speaking ? "2.4" : "2.1"}
        fill="#67e8f9"
        className="origin-center transition-all duration-150"
      />

      {/* Talking Mouth / Voice Wave */}
      {speaking ? (
        <g stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round">
          <line x1="13" y1="21.5" x2="13" y2="21.5" />
          <line x1="15.5" y1="20.3" x2="15.5" y2="22.7" />
          <line x1="18" y1="19.6" x2="18" y2="23.4" />
          <line x1="20.5" y1="20.3" x2="20.5" y2="22.7" />
          <line x1="23" y1="21.5" x2="23" y2="21.5" />
        </g>
      ) : (
        <path
          d="M14.2 21.3C15.5 22.4 20.5 22.4 21.8 21.3"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
