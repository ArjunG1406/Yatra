"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { EDITIONS } from "@/lib/content";
import { Kicker, Magnetic, RevealText } from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

const CHAPTER_LIST = [EDITIONS["26"], EDITIONS["25"]];

export function PastChapters() {
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: trackWrapRef,
    offset: ["start start", "end end"],
  });

  // Drive horizontal movement on desktop (from 0% to -64% of track)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const photoDrift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const railScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="editions"
      className="relative bg-zinc-50 text-zinc-950 border-b border-zinc-200"
    >
      {/* Desktop: Scroll-driven horizontal track */}
      <div
        ref={trackWrapRef}
        className={reduced ? "hidden lg:block py-20 px-8" : "hidden lg:block relative h-[250vh]"}
      >
        <div
          className={
            reduced
              ? "max-w-7xl mx-auto"
              : "sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center px-8 xl:px-12"
          }
        >
          {/* Section top bar + progress rail */}
          <div className="max-w-7xl w-full mx-auto mb-8 flex items-end justify-between gap-6">
            <div>
              <Kicker className="mb-2">Hall of Fame</Kicker>
              <RevealText
                text="Past Chapters"
                as="h2"
                className="font-display text-4xl xl:text-5xl font-black uppercase tracking-tight text-zinc-950"
              />
            </div>

            {!reduced && (
              <div className="w-64 pb-2">
                <div className="flex items-center justify-between font-label text-[10px] uppercase tracking-widest text-zinc-400 mb-2">
                  <span>Yathra ’26</span>
                  <span>Yathra ’25</span>
                  <span>’27 Next</span>
                </div>
                <div className="h-1 w-full rounded-full bg-zinc-200 overflow-hidden">
                  <motion.div
                    style={{ scaleX: railScale }}
                    className="h-full w-full origin-left bg-[#ff2d87]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Horizontal sliding track */}
          <motion.div
            style={reduced ? undefined : { x }}
            className="flex items-stretch gap-8 w-max max-w-none pl-[max(0px,calc((100vw-1280px)/2))]"
          >
            {CHAPTER_LIST.map((chapter) => (
              <div
                key={chapter.key}
                className="w-[78vw] max-w-[920px] rounded-3xl border border-zinc-200 bg-white p-8 shadow-[0_20px_50px_rgba(9,9,11,0.06)] grid grid-cols-12 gap-8 items-center shrink-0"
              >
                {/* Left details */}
                <div className="col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#ffe4f0] text-[#ff2d87] font-label text-[11px] font-bold uppercase tracking-widest mb-4">
                      {chapter.year} Edition
                    </span>
                    <h3 className="font-display text-4xl font-black uppercase tracking-tight text-zinc-950">
                      {chapter.name}
                    </h3>
                    <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                      {chapter.subtitle}
                    </p>

                    <div className="mt-5 p-3.5 rounded-2xl border border-zinc-200 bg-zinc-50 flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#ff2d87] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-label text-[10px] uppercase tracking-wider text-zinc-400 block">
                          Venue
                        </span>
                        <span className="text-xs font-bold text-zinc-900">
                          {chapter.venue}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Magnetic>
                      <Link
                        href={chapter.key === "26" ? "/yatra26" : "/yatra25"}
                        data-cursor="Open"
                        className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-950 text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-[#ff2d87] transition-colors"
                      >
                        <span>Explore {chapter.name}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Magnetic>
                  </div>
                </div>

                {/* Right 2-photo grid with inner frame drift */}
                <div className="col-span-7 grid grid-cols-2 gap-4">
                  {[chapter.coverImage, chapter.moments[1].src].map((imgSrc, pIdx) => (
                    <div
                      key={imgSrc}
                      className={`relative rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 ${
                        pIdx === 0 ? "aspect-[4/5]" : "aspect-[4/5] translate-y-4"
                      }`}
                    >
                      <motion.div
                        style={reduced ? undefined : { x: photoDrift }}
                        className="relative w-[114%] h-full -left-[7%]"
                      >
                        <Image
                          src={imgSrc}
                          alt={`${chapter.name} highlight ${pIdx + 1}`}
                          fill
                          sizes="320px"
                          className="object-cover"
                        />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Closing '27 Panel */}
            <div className="w-[54vw] max-w-[620px] rounded-3xl bg-zinc-950 text-white p-10 flex flex-col justify-between shrink-0 border border-zinc-800 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-10 font-display text-[220px] font-black leading-none text-white/5 select-none"
              >
                ’27
              </div>

              <div>
                <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#ff2d87] block mb-3">
                  Coming Up Next
                </span>
                <h3 className="font-display text-5xl font-black uppercase tracking-tight leading-none">
                  Yathra <span className="text-[#ff2d87]">’27</span>
                </h3>
                <p className="mt-4 text-sm text-zinc-400 max-w-sm leading-relaxed">
                  Your venture could headline the next chapter on stage at Travancore Hall, Technopark and advance toward the $1M Hult Prize Global Finals.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3 pt-8">
                <Magnetic>
                  <Link
                    href="#how-it-works"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff2d87] text-white font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
                  >
                    <span>See 4-Stage Roadmap</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Magnetic>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:border-[#ff2d87] transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Clean stacked layout */}
      <div className="lg:hidden py-16 px-5 sm:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <Kicker className="mb-2">Hall of Fame</Kicker>
          <RevealText
            text="Past Chapters"
            as="h2"
            className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-zinc-950"
          />
        </div>

        <div className="space-y-8">
          {CHAPTER_LIST.map((chapter) => (
            <div
              key={chapter.key}
              className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs"
            >
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[chapter.coverImage, chapter.moments[1].src].map((imgSrc, idx) => (
                  <div
                    key={imgSrc}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100"
                  >
                    <Image
                      src={imgSrc}
                      alt={`${chapter.name} moment ${idx + 1}`}
                      fill
                      sizes="50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ffe4f0] text-[#ff2d87] font-label text-[10px] font-bold uppercase tracking-widest mb-2">
                {chapter.year} Edition
              </span>
              <h3 className="font-display text-2xl font-black uppercase text-zinc-950">
                {chapter.name}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600">{chapter.subtitle}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-[#ff2d87]" />
                <span>{chapter.venue}</span>
              </div>

              <div className="mt-5">
                <Link
                  href={chapter.key === "26" ? "/yatra26" : "/yatra25"}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-[#ff2d87] transition-colors"
                >
                  <span>Explore {chapter.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
