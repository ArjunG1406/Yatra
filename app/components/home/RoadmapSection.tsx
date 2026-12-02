"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { STEPS, RoadmapStep } from "@/lib/content";
import { Kicker, RevealText } from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(1);
  const [lineProgress, setLineProgress] = useState(0);
  const [dotRatios, setDotRatios] = useState<number[]>([0, 0.33, 0.66, 0.98]);
  const railRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.68", "end 0.72"],
  });

  // Measure each dot's vertical ratio along the rail so blinking matches line arrival
  const measureDots = useCallback(() => {
    if (!railRef.current) return;
    const railH = Math.max(1, railRef.current.offsetHeight - 48);
    const ratios = STEPS.map((_, idx) => {
      const li = stepRefs.current[idx];
      if (!li) return idx / Math.max(1, STEPS.length - 1);
      // Center of the dot sits 24px below the top of each li
      const dotY = li.offsetTop;
      return Math.min(1, Math.max(0, dotY / railH));
    });
    setDotRatios(ratios);
  }, []);

  useEffect(() => {
    measureDots();
    window.addEventListener("resize", measureDots);
    return () => window.removeEventListener("resize", measureDots);
  }, [measureDots]);

  useMotionValueEvent(scrollYProgress, "change", (val) => {
    setLineProgress(val);
    let highest = 1;
    for (let i = 0; i < dotRatios.length; i++) {
      if (val >= dotRatios[i] - 0.015) {
        highest = i + 1;
      }
    }
    setActivePhase(highest);
  });

  const effectiveProgress = reduced ? 1 : lineProgress;

  return (
    <section
      id="how-it-works"
      aria-labelledby="roadmap-heading"
      className="relative bg-white text-zinc-950 py-20 sm:py-28 px-5 sm:px-8 border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <Kicker className="mb-3">Program Roadmap</Kicker>
          <RevealText
            text="Stages of Yathra ’27"
            as="h2"
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950"
          />
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-lg">
            Four milestone stages taking your startup from initial concept note to the live Grand Finale at Technopark.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky flipping phase number on desktop */}
          <div className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3">
              Active Stage
            </span>
            <div className="relative h-40 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activePhase}
                  initial={reduced ? false : { y: 40, opacity: 0, rotateX: -35 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={reduced ? undefined : { y: -40, opacity: 0, rotateX: 35 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[136px] font-black leading-none tracking-[-0.06em] text-[#ff2d87] select-none block"
                >
                  0{activePhase}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mt-2 pt-4 border-t border-zinc-200 max-w-xs">
              <span className="font-label text-[11px] font-bold uppercase tracking-wider text-zinc-500 block">
                {STEPS[activePhase - 1]?.phase}
              </span>
              <span className="font-display text-lg font-extrabold text-zinc-950">
                {STEPS[activePhase - 1]?.title}
              </span>
            </div>
          </div>

          {/* Drawing vertical timeline + 4 phase items */}
          <div ref={railRef} className="lg:col-span-8 relative pl-8 sm:pl-11">
            {/* Base track line starting right at dot 1 */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-7 bottom-10 w-[2px] bg-zinc-200 z-0"
            />
            {/* Animated pink fill line */}
            <motion.div
              aria-hidden="true"
              style={reduced ? { scaleY: 1 } : { scaleY: scrollYProgress }}
              className="absolute left-[11px] sm:left-[15px] top-7 bottom-10 w-[2px] bg-[#ff2d87] origin-top z-0"
            />

            <ol className="space-y-8 sm:space-y-12">
              {STEPS.map((step, i) => {
                const isReached = effectiveProgress >= (dotRatios[i] ?? i * 0.33) - 0.015;
                const isCurrent = activePhase === step.number;
                return (
                  <RoadmapCard
                    key={step.number}
                    step={step}
                    isReached={isReached}
                    isCurrent={isCurrent}
                    reduced={reduced}
                    itemRef={(el) => {
                      stepRefs.current[i] = el;
                    }}
                  />
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoadmapCard({
  step,
  isReached,
  isCurrent,
  reduced,
  itemRef,
}: {
  step: RoadmapStep;
  isReached: boolean;
  isCurrent: boolean;
  reduced: boolean;
  itemRef: (el: HTMLLIElement | null) => void;
}) {
  return (
    <li ref={itemRef} className="relative">
      {/* Timeline dot with blinking pulse ring when reached by the drawn pink line */}
      <div
        aria-hidden="true"
        className="absolute -left-[28px] sm:-left-[36px] top-6 z-10 flex h-4 w-4 items-center justify-center"
      >
        {isReached && !reduced && (
          <span
            className={`absolute inset-0 rounded-full bg-[#ff2d87] ${
              isCurrent ? "animate-ping opacity-75" : "animate-pulse opacity-40"
            }`}
          />
        )}
        <motion.span
          animate={
            isReached && !reduced
              ? { scale: [1, 1.45, 1.15] }
              : { scale: 1 }
          }
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={`relative h-3.5 w-3.5 rounded-full border-2 border-white transition-colors duration-200 ${
            isReached
              ? "bg-[#ff2d87] shadow-[0_0_0_4px_rgba(255,45,135,0.22)]"
              : "bg-zinc-300"
          }`}
        />
      </div>

      <div
        className={`rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${
          isReached
            ? "border-[#ff2d87]/50 bg-[#ffe4f0]/35 shadow-[0_14px_40px_rgba(255,45,135,0.08)]"
            : "border-zinc-200 bg-white"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-3">
            <span
              className={`font-display text-2xl sm:text-3xl font-black transition-colors ${
                isReached ? "text-[#ff2d87]" : "text-zinc-300"
              }`}
            >
              0{step.number}
            </span>
            <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-[#ff2d87]">
              {step.phase}
            </span>
          </div>

          <span className="px-3 py-1 rounded-full border border-zinc-200 bg-white font-label text-[10px] font-bold uppercase tracking-wider text-zinc-600">
            {step.meta}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
          {step.title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
          {step.description}
        </p>
      </div>
    </li>
  );
}
