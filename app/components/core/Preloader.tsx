"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useReducedMotionPref } from "./hooks";

export const LOAD_SECONDS = 1.9;
export const HOLD_MS = 220;

// Module-level flag: false on full browser load / refresh, set to true only once loading completes/skips
let hasPlayedFullLoad = false;

export function Preloader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState<"loading" | "splitting" | "done">(() =>
    hasPlayedFullLoad || !isHome ? "done" : "loading"
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isHome || hasPlayedFullLoad || reduced) {
      const doneRaf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(doneRaf);
    }

    const start = performance.now();
    const duration = LOAD_SECONDS * 1000;
    let raf = 0;
    let splitTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.1);
      setProgress(Math.round(eased * 100));

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        hasPlayedFullLoad = true;
        splitTimer = setTimeout(() => {
          setPhase("splitting");
          doneTimer = setTimeout(() => setPhase("done"), 750);
        }, HOLD_MS);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (splitTimer) clearTimeout(splitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [isHome, reduced]);

  const handleSkip = () => {
    if (phase === "loading") {
      hasPlayedFullLoad = true;
      setProgress(100);
      setPhase("splitting");
      setTimeout(() => setPhase("done"), 600);
    }
  };

  if (!isHome || phase === "done" || reduced) return null;

  return (
    <AnimatePresence>
      <div
        role="status"
        aria-label="Loading Yathra ’27"
        onClick={handleSkip}
        className="fixed inset-0 z-[10000] cursor-pointer select-none pointer-events-auto overflow-hidden"
      >
        {/* Top half panel */}
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-zinc-950 border-b border-white/10"
          initial={{ y: "0%" }}
          animate={phase === "splitting" ? { y: "-100%" } : { y: "0%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Bottom half panel */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-zinc-950 border-t border-white/10"
          initial={{ y: "0%" }}
          animate={phase === "splitting" ? { y: "100%" } : { y: "0%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Center wordmark, spinning white $, and working progress bar */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6"
          animate={phase === "splitting" ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span
              aria-hidden="true"
              className="font-display text-4xl sm:text-5xl font-black text-white spin-slow inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#ff2d87] shadow-[0_0_40px_rgba(255,45,135,0.55)]"
            >
              $
            </span>
            <div className="flex items-baseline">
              <span className="font-display text-4xl sm:text-6xl font-black tracking-[-0.06em] uppercase text-white">
                Yathra
              </span>
              <span className="font-display ml-1 text-lg sm:text-2xl font-black text-[#ff2d87]">
                ’27
              </span>
            </div>
          </div>

          {/* Progress bar + percentage */}
          <div className="w-56 sm:w-72">
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#ff2d87] rounded-full shadow-[0_0_12px_rgba(255,45,135,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between font-label text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              <span>Hult Prize · UCEK</span>
              <span className="tabular-nums text-white">{progress}%</span>
            </div>
          </div>

          <span className="mt-8 font-label text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            Click anywhere to skip
          </span>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
