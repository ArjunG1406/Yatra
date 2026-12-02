"use client";

import React from "react";
import { VelocityMarquee } from "../ui/motion";

const PERK_ITEMS = [
  "$1M Global Seed Track",
  "1-on-1 Founder Mentorship",
  "Technopark Grand Finale",
  "Pan-India Collegiate Reach",
  "17 UN Sustainable Development Goals",
];

const ACTION_ITEMS = ["Build", "Validate", "Pitch", "Scale"];

export function HighlightBands() {
  return (
    <section
      aria-label="Program Highlights"
      className="relative w-full overflow-hidden bg-white py-10 sm:py-14 border-b border-zinc-200 select-none"
    >
      {/* Band 1: Key perks in vibrant pink */}
      <div className="-rotate-[1.4deg] scale-[1.03] bg-[#ff2d87] text-white py-3.5 sm:py-4 shadow-md">
        <VelocityMarquee baseVelocity={-24}>
          {PERK_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-5 px-5 font-display text-sm sm:text-lg font-extrabold uppercase tracking-wider"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-white/60">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>

      {/* Band 2: Build, Validate, Pitch, Scale in dark ink */}
      <div className="rotate-[1.4deg] scale-[1.03] -mt-2 bg-zinc-950 text-white py-3.5 sm:py-4 shadow-md">
        <VelocityMarquee baseVelocity={20}>
          {ACTION_ITEMS.map((word) => (
            <span
              key={word}
              className="inline-flex items-center gap-6 px-6 font-display text-base sm:text-xl font-black uppercase tracking-[0.16em]"
            >
              <span>{word}</span>
              <span aria-hidden="true" className="text-[#ff2d87]">
                •
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
