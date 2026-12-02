"use client";

import React from "react";
import { STATS, VALUE_POINTS } from "@/lib/content";
import { Counter, Kicker, Parallax, RevealText, ScrubText } from "../ui/motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white text-zinc-950 py-20 sm:py-28 px-5 sm:px-8 border-b border-zinc-200"
    >
      {/* Subtle drifting decorative shapes */}
      <Parallax
        offset={50}
        className="pointer-events-none hidden md:block absolute -top-10 right-8 z-0 select-none"
      >
        <div className="h-44 w-44 rounded-full border border-[#ff2d87]/20 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full border border-dashed border-[#ff2d87]/35" />
        </div>
      </Parallax>

      <Parallax
        offset={-40}
        className="pointer-events-none hidden md:block absolute bottom-12 -left-10 z-0 select-none"
      >
        <span className="font-display text-[130px] font-black leading-none text-outline-pink opacity-35">
          $1M
        </span>
      </Parallax>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-4xl">
          <Kicker className="mb-3">The Initiative</Kicker>
          <RevealText
            text="About Yathra"
            as="h2"
            className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950 leading-[0.98]"
          />

          {/* ScrubText intro paragraph that lights up on scroll */}
          <ScrubText
            text="Yathra is the premier collegiate venture pitching program organized by Hult Prize at University College of Engineering Kariavattom (UCEK), University of Kerala. Open to students nationwide to build scalable, sustainable businesses aligned with the UN Sustainable Development Goals."
            className="mt-7 text-xl sm:text-3xl font-semibold tracking-tight text-zinc-900 leading-snug"
          />
        </div>

        {/* 4 Value cards that fill cleanly on hover */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VALUE_POINTS.map((point) => (
            <div
              key={point.num}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 transition-colors duration-300 hover:border-[#ff2d87]"
            >
              {/* Hover fill sweep */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#ff2d87] translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              <div className="relative z-10 flex flex-col justify-between h-full min-h-[150px]">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-label text-xs font-bold text-[#ff2d87] group-hover:text-white transition-colors">
                    {point.num}
                  </span>
                  <span className="font-label text-[10px] uppercase tracking-wider text-zinc-400 group-hover:text-pink-100 transition-colors">
                    {point.accent}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-zinc-950 group-hover:text-white transition-colors mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 group-hover:text-pink-50 transition-colors leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Animated Stats Row */}
        <div className="mt-14 pt-12 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <div className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <span className="mt-2 font-display text-sm sm:text-base font-bold text-[#ff2d87]">
                {stat.label}
              </span>
              <span className="font-label text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
