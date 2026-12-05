"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ALL_PARTNERS, BENEFIT_CATEGORIES, BenefitCategory } from "@/lib/content";
import {
  FadeUp,
  Kicker,
  Magnetic,
  Parallax,
  RevealText,
  VelocityMarquee,
} from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

const PINK = "#ff2d87";

export function PartnersView() {
  const reduced = useReducedMotionPref();

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* ─────────────────── 1. HERO: TITLE, FLOATING LOGO CARD, & 6 BENEFIT NAMES ─────────────────── */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-zinc-200">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-800 text-xs font-bold uppercase tracking-wider hover:border-[#ff2d87] hover:text-[#ff2d87] transition-all shadow-2xs group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <Kicker className="mb-3">Why Sponsor Our Event?</Kicker>
            <RevealText
              text="What You Get by Sponsoring Yathra"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950 leading-[0.98]"
            />
            <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
              Partnering with Yathra ’27 connects your brand with India’s brightest collegiate innovators, developers, and social startup founders from campus outreach to the Travancore Hall Grand Finale.
            </p>

            {/* Quick 6 Benefit Name Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {BENEFIT_CATEGORIES.map((cat) => (
                <a
                  key={cat.number}
                  href={`#benefit-${cat.number}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 hover:border-[#ff2d87] hover:bg-[#ffe4f0]/60 text-xs font-semibold text-zinc-800 transition-colors"
                >
                  <span className="font-label text-[10px] font-bold text-[#ff2d87]">
                    {cat.number}
                  </span>
                  <span>{cat.title}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Floating Yathra '27 Logo Card */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Parallax offset={24}>
              <motion.div
                animate={reduced ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-8 shadow-[0_20px_50px_rgba(9,9,11,0.08)] flex flex-col items-center text-center"
              >
                <Image
                  src="/yathra27.png"
                  alt="Yathra ’27 Official Brand Mark"
                  width={182}
                  height={81}
                  priority
                  className="h-12 sm:h-14 w-auto object-contain mb-4"
                />
                <span className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff2d87]">
                  Official Partnership Deck
                </span>
                <span className="text-xs text-zinc-500 mt-1">
                  Hult Prize · UCEK · Technopark
                </span>
              </motion.div>
            </Parallax>
          </div>
        </div>
      </section>

      {/* ─────────────────── 2. BENEFIT CARDS (STACKING/SHRINKING DESKTOP, LIST ON MOBILE) ─────────────────── */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="hidden md:block space-y-8">
          {BENEFIT_CATEGORIES.map((category, idx) => (
            <StackingBenefitCard
              key={category.number}
              category={category}
              index={idx}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Plain readable list on phones (< md) */}
        <div className="md:hidden space-y-10">
          {BENEFIT_CATEGORIES.map((category) => (
            <div
              key={category.number}
              id={`benefit-${category.number}`}
              className="pb-8 border-b border-zinc-200 last:border-b-0"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-label text-xs font-bold text-[#ff2d87]">
                  {category.number}
                </span>
                <span className="font-label text-[10px] uppercase tracking-wider text-zinc-400">
                  {category.tag}
                </span>
              </div>
              <h2 className="font-display text-xl font-black text-zinc-950 mb-3">
                {category.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                {category.description}
              </p>
              <ul className="space-y-2">
                {category.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#ff2d87]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────── 3. PINK MARQUEE BAND OF BENEFIT THEMES ─────────────────── */}
      <section
        aria-label="Sponsorship Themes"
        className="w-full bg-[#ff2d87] text-white py-4 sm:py-5 border-y border-pink-600/20 overflow-hidden"
      >
        <VelocityMarquee baseVelocity={-2.2}>
          {[...BENEFIT_CATEGORIES, ...BENEFIT_CATEGORIES].map((cat, idx) => (
            <span
              key={`${cat.number}-${idx}`}
              className="inline-flex items-center gap-5 px-5 font-display text-base sm:text-xl font-black uppercase tracking-wider"
            >
              <span>{cat.title}</span>
              <span aria-hidden="true" className="text-white/60">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </section>

      {/* ─────────────────── 4. SPONSOR WALL (ALL 24 LOGOS ACROSS BOTH EDITIONS) ─────────────────── */}
      <section className="w-full bg-white text-zinc-950 py-20 sm:py-28 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14 sm:mb-16">
            <Kicker className="mb-2">Our Network & Ecosystem</Kicker>
            <RevealText
              text="Sponsors of Yathra"
              as="h2"
              className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950"
            />
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
              Leading government bodies, corporations, technology platforms, and startup incubators that have supported Yathra across editions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {ALL_PARTNERS.map((sponsor) => (
              <div
                key={sponsor.src}
                title={sponsor.name}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white h-28 sm:h-36 flex items-center justify-center p-4 transition-colors duration-300 hover:border-[#ff2d87]/50"
              >
                {/* Hover fill sweep */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#ffe4f0]/60 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <Image
                  src={sponsor.src}
                  alt={sponsor.name}
                  width={300}
                  height={130}
                  className={`relative z-10 ${
                    sponsor.type === "square"
                      ? "max-h-18 sm:max-h-22 max-w-[130px] sm:max-w-[165px]"
                      : sponsor.type === "compact"
                      ? "max-h-16 sm:max-h-20 max-w-[150px] sm:max-w-[190px]"
                      : sponsor.type === "xwide"
                      ? "max-h-11 sm:max-h-13 max-w-[190px] sm:max-w-[240px]"
                      : "max-h-14 sm:max-h-16 max-w-[175px] sm:max-w-[220px]"
                  } w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── 5. BECOME A PARTNER CTA ─────────────────── */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-5xl mx-auto text-center">
        <FadeUp>
          <Kicker className="mb-3 justify-center">Partner With Us</Kicker>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950">
            Ready to Back Kerala’s Top Student Founders?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Reach out to our organizing committee for custom sponsorship tiers, workshop collaborations, and recruitment booths at Yathra ’27.
          </p>
          <div className="mt-8 flex justify-center">
            <Magnetic>
              <a
                href="mailto:hultprizeucek@gmail.com?subject=Sponsorship%20Inquiry%20%E2%80%94%20Yathra%20%E2%80%9927&body=Hello%20Hult%20Prize%20UCEK%20Team%2C%0A%0AWe%20would%20like%20to%20explore%20sponsoring%20Yathra%20%E2%80%9927."
                data-cursor="Open"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#ff2d87] text-white font-display font-bold text-sm uppercase tracking-wider shadow-[0_14px_34px_rgba(255,45,135,0.35)] hover:brightness-105 transition-all"
              >
                <span>Become a Partner</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>
          </div>
        </FadeUp>
      </section>
    </main>
  );
}

function StackingBenefitCard({
  category,
  index,
  reduced,
}: {
  category: BenefitCategory;
  index: number;
  reduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.25", "end 0.1"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <div
      ref={cardRef}
      id={`benefit-${category.number}`}
      style={{ top: `${88 + index * 14}px` }}
      className="sticky"
    >
      <motion.div
        style={reduced ? undefined : { scale }}
        className="rounded-3xl border border-zinc-200 bg-white p-8 lg:p-10 shadow-[0_18px_45px_rgba(9,9,11,0.06)]"
      >
        <div className="flex items-baseline justify-between gap-4 mb-4 pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-3.5">
            <span className="font-display text-2xl font-black" style={{ color: PINK }}>
              {category.number}
            </span>
            <h2 className="font-display text-2xl font-black text-zinc-950 tracking-tight">
              {category.title}
            </h2>
          </div>
          <span className="font-label text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            {category.tag}
          </span>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-5">
          {category.description}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {category.points.map((pt, i) => (
            <li
              key={i}
              className="rounded-2xl border border-zinc-100 bg-zinc-50/80 p-3.5 flex items-start gap-2.5 text-xs text-zinc-700 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#ff2d87]" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
