"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function MobileBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="sm:hidden fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-[#0c1021]/90 border border-cyan-400/40 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] backdrop-blur-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
