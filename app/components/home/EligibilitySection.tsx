"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Kicker, Magnetic, RevealText } from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

export function EligibilitySection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  // Expanding pink panel width & radius as it enters view
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const row1X = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const row2X = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section id="eligibility" ref={ref} className="w-full bg-white overflow-hidden">
      <motion.div
        style={reduced ? undefined : { scale, borderRadius }}
        className="relative w-full bg-[#ff2d87] text-white py-10 sm:py-12 px-5 sm:px-8 overflow-hidden shadow-xl"
      >
        {/* Sliding opposite word rows positioned strictly in background (zero extra height) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center gap-1 opacity-15 overflow-hidden"
        >
          <motion.div
            style={reduced ? undefined : { x: row1X }}
            className="whitespace-nowrap font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none text-outline-white"
          >
            UNDERGRADUATE • POSTGRADUATE • DOCTORAL • ALL DISCIPLINES •
          </motion.div>
          <motion.div
            style={reduced ? undefined : { x: row2X }}
            className="whitespace-nowrap font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none text-outline-white"
          >
            EVERY CAMPUS ACROSS INDIA • SOCIAL VENTURE FOUNDERS •
          </motion.div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <Kicker light className="mb-2">
              Eligibility
            </Kicker>
            <RevealText
              text="Who Can Apply?"
              as="h2"
              className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none"
            />
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-pink-50 leading-relaxed">
              Open to enrolled{" "}
              <strong className="font-bold text-white underline decoration-white/50 underline-offset-4">
                Undergraduate, Postgraduate, and Doctoral students
              </strong>{" "}
              from all academic disciplines, colleges, and universities across India. Teams of 2–4 founders building for impact can pitch on stage.
            </p>
          </div>

          <div className="shrink-0">
            <Magnetic>
              <Link
                href="/partners"
                data-cursor="Open"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-zinc-950 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white hover:text-zinc-950 transition-colors shadow-lg"
              >
                <span>Sponsor & Partner With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
