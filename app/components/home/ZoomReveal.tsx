"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BackgroundVideo } from "../ui/BackgroundVideo";
import { useReducedMotionPref } from "../core/hooks";

/**
 * ZoomReveal:
 * Pinned scroll showcase:
 * 1. Starts with "BE SEEN WITH YATHRA" together at center.
 * 2. On scroll down, "BE SEEN" and "WITH YATHRA" split apart left & right while
 *    the framed photo pops out from the center.
 * 3. As the photo becomes visible and expands to full screen, the split words
 *    keep moving sideways and fade away, revealing "Pitch where it matters."
 */
export function ZoomReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Photo pops out as text splits, then zooms to full screen
  const frameScale = useTransform(scrollYProgress, [0.1, 0.36, 0.78], [0.06, 0.44, 1]);
  const frameOpacity = useTransform(scrollYProgress, [0.08, 0.22], [0, 1]);
  const frameRadius = useTransform(scrollYProgress, [0.36, 0.78], [28, 0]);

  // Text starts together at center, splits sideways, and fades out once photo is visible
  const leftWordX = useTransform(scrollYProgress, [0.06, 0.56], ["0vw", "-46vw"]);
  const rightWordX = useTransform(scrollYProgress, [0.06, 0.56], ["0vw", "46vw"]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.28, 0.52], [1, 1, 0]);

  // Peak zoom overlay
  const revealOpacity = useTransform(scrollYProgress, [0.62, 0.86], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.62, 0.86], [28, 0]);

  if (reduced) {
    return (
      <section className="relative w-full py-16 sm:py-24 px-5 sm:px-8 bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <p className="font-label text-xs uppercase tracking-[0.2em] text-[#ff2d87] mb-3">
            Be seen with Yathra
          </p>
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/15">
            <BackgroundVideo
              src="/videos/yathra.mp4"
              poster="/yathra/yatra26part/event1.jpg"
              alt="Yathra live stage pitching at Travancore Hall"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-8">
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight">
                Pitch where it matters
              </h2>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] sm:h-[250vh] w-full bg-zinc-950 text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Popping & expanding framed visual */}
        <motion.div
          style={{
            scale: frameScale,
            opacity: frameOpacity,
            borderRadius: frameRadius,
          }}
          className="relative w-full h-full overflow-hidden border border-white/15 shadow-2xl origin-center z-10"
        >
          <BackgroundVideo
            src="/videos/yathra.mp4"
            poster="/yathra/yatra26part/event1.jpg"
            alt="Yathra live stage pitching at Travancore Hall, Technopark"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-zinc-950/55" />
        </motion.div>

        {/* Centered intro phrase that splits sideways & fades as the photo appears */}
        <motion.div
          style={{ opacity: introOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2.5 sm:gap-4 px-4 z-20"
        >
          <motion.span
            style={{ x: leftWordX }}
            className="font-display whitespace-nowrap text-[clamp(1.35rem,5.2vw,3.75rem)] font-black uppercase tracking-tight text-white drop-shadow-lg"
          >
            Be seen
          </motion.span>
          <motion.span
            style={{ x: rightWordX }}
            className="font-display whitespace-nowrap text-[clamp(1.35rem,5.2vw,3.75rem)] font-black uppercase tracking-tight text-[#ff2d87] drop-shadow-lg"
          >
            with Yathra
          </motion.span>
        </motion.div>

        {/* Peak zoom overlay ("Pitch where it matters") */}
        <motion.div
          style={{ opacity: revealOpacity, y: revealY }}
          className="pointer-events-none absolute inset-x-5 sm:inset-x-12 bottom-12 sm:bottom-16 z-20 max-w-4xl"
        >
          <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#ff2d87] block mb-2">
            Travancore Hall · Technopark
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.96] text-white">
            Pitch where it matters.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-200 max-w-lg">
            Step onto Kerala’s flagship collegiate startup stage in front of venture partners, founders, and ecosystem builders.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
