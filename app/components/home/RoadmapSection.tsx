"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll } from "motion/react";
import { STEPS, RoadmapStep } from "@/lib/content";
import { Kicker, RevealText } from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(1);
  const railRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.7", "end 0.65"],
  });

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
          <div ref={railRef} className="lg:col-span-8 relative pl-7 sm:pl-10">
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-3 bottom-3 w-[2px] bg-zinc-200"
            />
            {/* Animated pink fill line */}
            <motion.div
              aria-hidden="true"
              style={reduced ? { scaleY: 1 } : { scaleY: scrollYProgress }}
              className="absolute left-2 sm:left-3 top-3 bottom-3 w-[2px] bg-[#ff2d87] origin-top"
            />

            <ol className="space-y-8 sm:space-y-12">
              {STEPS.map((step) => (
                <RoadmapCard
                  key={step.number}
                  step={step}
                  isActive={activePhase === step.number}
                  onActivate={() => setActivePhase(step.number)}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoadmapCard({
  step,
  isActive,
  onActivate,
}: {
  step: RoadmapStep;
  isActive: boolean;
  onActivate: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-35% 0px -45% 0px" });

  React.useEffect(() => {
    if (inView) onActivate();
  }, [inView, onActivate]);

  return (
    <li ref={ref} className="relative">
      {/* Timeline dot */}
      <span
        aria-hidden="true"
        className={`absolute -left-[25px] sm:-left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white transition-all duration-300 ${
          isActive
            ? "bg-[#ff2d87] scale-125 shadow-[0_0_0_4px_rgba(255,45,135,0.2)]"
            : "bg-zinc-300"
        }`}
      />

      <div
        className={`rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${
          isActive
            ? "border-[#ff2d87]/50 bg-[#ffe4f0]/35 shadow-[0_14px_40px_rgba(255,45,135,0.08)]"
            : "border-zinc-200 bg-white"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-3">
            <span
              className={`font-display text-2xl sm:text-3xl font-black transition-colors ${
                isActive ? "text-[#ff2d87]" : "text-zinc-300"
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
