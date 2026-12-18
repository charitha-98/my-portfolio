"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollBusTrace() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const pulseLeft = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-16 z-40 w-full h-[1.5px] bg-white/[0.06] select-none"
    >
      {/* Energized Current Fill (Left -> Right) */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "left" }}
        className="h-full w-full bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
      />

      {/* Moving Current Pulse Head */}
      <motion.div
        style={{ left: pulseLeft }}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(34,211,238,1),0_0_24px_rgba(139,92,246,0.85)]"
      />
    </div>
  );
}
