"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Quote,
  X,
} from "lucide-react";
import { EditionData } from "@/lib/content";
import {
  FadeUp,
  Kicker,
  Parallax,
  ParallaxImage,
  RevealText,
} from "../ui/motion";
import { useReducedMotionPref } from "../core/hooks";

export function EditionView({ edition }: { edition: EditionData }) {
  const reduced = useReducedMotionPref();
  const heroRef = useRef<HTMLElement>(null);
  const reelWrapRef = useRef<HTMLDivElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [reelConstraint, setReelConstraint] = useState(-900);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.16]);
  const heroOpacity = useTransform(heroScroll, [0, 0.9], [1, 0.25]);

  // Measure horizontal drag constraint for the moments reel
  useEffect(() => {
    const updateConstraint = () => {
      if (!reelWrapRef.current) return;
      const diff = reelWrapRef.current.scrollWidth - reelWrapRef.current.clientWidth;
      setReelConstraint(Math.min(0, -diff - 24));
    };
    updateConstraint();
    window.addEventListener("resize", updateConstraint);
    return () => window.removeEventListener("resize", updateConstraint);
  }, []);

  // Keyboard navigation & scroll lock for lightbox preview
  useEffect(() => {
    if (previewIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewIndex(null);
      } else if (e.key === "ArrowLeft") {
        setPreviewIndex((prev) =>
          prev !== null ? (prev - 1 + edition.gallery.length) % edition.gallery.length : null
        );
      } else if (e.key === "ArrowRight") {
        setPreviewIndex((prev) =>
          prev !== null ? (prev + 1) % edition.gallery.length : null
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewIndex, edition.gallery.length]);

  const letters = edition.name.split("");

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* ─────────────────── 1. FULL-SCREEN SCROLL-ZOOM HERO ─────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[88vh] sm:min-h-screen w-full overflow-hidden bg-zinc-950 text-white flex flex-col justify-between pt-24 sm:pt-28 pb-14 px-5 sm:px-8"
      >
        {/* Background photo zooming gently on scroll */}
        <motion.div
          style={reduced ? undefined : { scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={edition.coverImage}
            alt={edition.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-zinc-950/65" />
        </motion.div>

        {/* Top controls: Back to Home + sliding '25/'26 switcher */}
        <div className="relative z-20 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          {/* Sliding '25 / '26 switcher */}
          <div className="relative inline-flex items-center p-1 rounded-full bg-white/10 backdrop-blur-xl border border-white/20">
            {(["25", "26"] as const).map((k) => {
              const active = edition.key === k;
              return (
                <Link
                  key={k}
                  href={k === "25" ? "/yatra25" : "/yatra26"}
                  className={`relative z-10 px-4 py-1.5 rounded-full font-display text-xs font-bold transition-colors ${
                    active ? "text-zinc-950" : "text-white/75 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="edition-switcher-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white -z-10 shadow-sm"
                    />
                  )}
                  Yathra ’{k}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Hero Title: letter-by-letter reveal + year badge */}
        <div className="relative z-20 max-w-6xl w-full mx-auto pt-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-[#fcc30b] text-zinc-950 font-display text-xs font-black uppercase tracking-wider">
              {edition.year} Edition
            </span>
            <span className="font-label text-xs uppercase tracking-[0.2em] text-pink-200 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#ff2d87]" />
              {edition.venue}
            </span>
          </div>

          <h1
            aria-label={edition.name}
            className="font-display text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-[-0.04em] leading-none text-white flex flex-wrap"
          >
            {letters.map((char, idx) => (
              <span key={idx} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: reduced ? 0 : idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-zinc-200 max-w-2xl leading-relaxed">
            {edition.subtitle}
          </p>
        </div>
      </section>

      {/* ─────────────────── 2. MOMENTS REEL (DRAG SIDEWAYS) ─────────────────── */}
      <section className="py-20 sm:py-24 bg-white border-b border-zinc-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Kicker className="mb-2">Moments Reel</Kicker>
            <RevealText
              text={`Flashbacks from ${edition.name}`}
              as="h2"
              className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950"
            />
          </div>
          <span className="font-label text-xs uppercase tracking-[0.18em] text-zinc-400">
            Drag cards sideways →
          </span>
        </div>

        <div ref={reelWrapRef} className="px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden">
          <motion.div
            drag={reduced ? false : "x"}
            dragConstraints={{ left: reelConstraint, right: 0 }}
            dragElastic={0.12}
            data-cursor="Drag"
            className="flex gap-5 sm:gap-6 cursor-grab active:cursor-grabbing w-max"
          >
            {edition.moments.map((moment, idx) => (
              <div
                key={idx}
                className="w-[76vw] sm:w-[380px] md:w-[440px] shrink-0 rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 shadow-sm group select-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={moment.src}
                    alt={moment.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 76vw, 440px"
                    className="object-cover pointer-events-none group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#ff2d87] text-white font-label text-[10px] font-bold uppercase tracking-wider">
                    {moment.tag}
                  </span>
                </div>
                <div className="p-5 sm:p-6 bg-white text-zinc-950">
                  <h3 className="font-display text-lg font-extrabold tracking-tight">
                    {moment.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 line-clamp-2 leading-relaxed">
                    {moment.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── 3. WINNERS (ALTERNATING LAYOUT, WIPE PHOTOS, PARALLAX BADGES) ─────────────────── */}
      <section className="py-20 sm:py-28 max-w-6xl mx-auto px-5 sm:px-8 border-b border-zinc-200">
        <div className="max-w-2xl mb-14 sm:mb-20">
          <Kicker className="mb-2">Hall of Fame</Kicker>
          <RevealText
            text={`${edition.name} Champions`}
            as="h2"
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950"
          />
        </div>

        <div className="space-y-16 sm:space-y-24">
          {edition.winners.map((winner, i) => {
            const isOdd = i % 2 === 1;
            return (
              <div
                key={winner.place}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                {/* Wipe-reveal Parallax Image */}
                <div className={`md:col-span-7 relative ${isOdd ? "md:order-2" : ""}`}>
                  <ParallaxImage
                    src={winner.image}
                    alt={winner.place}
                    aspectClass="aspect-[16/10]"
                    className="rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm"
                    wipe
                  />

                  {/* Parallax floating rank badge */}
                  <Parallax
                    offset={24}
                    className={`hidden sm:block absolute -top-5 ${
                      isOdd ? "-left-5" : "-right-5"
                    } z-20`}
                  >
                    <div className="h-16 w-16 rounded-2xl bg-[#ff2d87] text-white font-display text-2xl font-black flex items-center justify-center shadow-[0_12px_28px_rgba(255,45,135,0.4)] border-2 border-white">
                      {winner.rank}
                    </div>
                  </Parallax>
                </div>

                {/* Narrative block */}
                <div className={`md:col-span-5 ${isOdd ? "md:order-1" : ""}`}>
                  <FadeUp>
                    <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[#ff2d87] block mb-2">
                      {winner.place}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-950 mb-3">
                      Podium Laureate {winner.rank}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {winner.desc}
                    </p>
                  </FadeUp>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────── 4. GALLERY & LIGHTBOX ─────────────────── */}
      <section className="py-20 sm:py-28 max-w-6xl mx-auto px-5 sm:px-8 border-b border-zinc-200">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Kicker className="mb-2 justify-center">Visual Chronicles</Kicker>
          <RevealText
            text={`${edition.name} Gallery`}
            as="h2"
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950 justify-center"
          />
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            Click any moment to open full-screen preview with arrow-key and thumbnail navigation.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {edition.gallery.map((photo, idx) => {
            const isHero = idx === 0;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setPreviewIndex(idx)}
                data-cursor="View"
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-zinc-950 text-left cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 ${
                  isHero
                    ? "col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[430px]"
                    : "col-span-1 aspect-[4/3] sm:aspect-[16/10]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes={isHero ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-label font-bold uppercase tracking-wider text-white ${
                      isHero ? "bg-[#ff2d87]" : "bg-black/60 backdrop-blur-md border border-white/20"
                    }`}
                  >
                    {photo.tag}
                  </span>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-6 z-10">
                  <div className="flex items-center gap-1 text-[10px] sm:text-xs text-zinc-300 mb-1">
                    <MapPin className="w-3 h-3 text-[#ff2d87]" />
                    <span className="truncate">{photo.location}</span>
                  </div>
                  <h3
                    className={`font-display font-bold text-white leading-snug ${
                      isHero ? "text-base sm:text-2xl" : "text-xs sm:text-base line-clamp-1"
                    }`}
                  >
                    {photo.title}
                  </h3>
                  {isHero && (
                    <p className="text-xs sm:text-sm text-zinc-300 mt-1 line-clamp-2 max-w-lg">
                      {photo.desc}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─────────────────── 5. REVIEWS ─────────────────── */}
      <section className="py-20 sm:py-24 max-w-5xl mx-auto px-5 sm:px-8 border-b border-zinc-200">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Kicker className="mb-2 justify-center">Ecosystem Reflections</Kicker>
          <RevealText
            text={`Voices of ${edition.name}`}
            as="h2"
            className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-zinc-950 justify-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {edition.reviews.map((rev, i) => (
            <FadeUp
              key={i}
              delay={i * 0.08}
              className="rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-[#ff2d87] opacity-65 mb-4" />
                <p className="text-sm text-zinc-700 leading-relaxed italic">
                  “{rev.quote}”
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/80">
                <span className="font-display text-sm font-bold text-zinc-950 block">
                  {rev.author}
                </span>
                <span className="text-xs text-zinc-500">{rev.role}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ─────────────────── 6. EDITION PARTNERS (SPREAD FROM CENTER) ─────────────────── */}
      <section className="py-20 sm:py-24 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-label text-[11px] sm:text-xs tracking-[0.2em] font-semibold uppercase text-zinc-400 block">
            Hult Prize · University College of Engineering
          </span>
          <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#ff2d87] block mt-1">
            Presents
          </span>

          <div className="flex items-center justify-center gap-3 my-3">
            <span className="font-display text-5xl sm:text-6xl font-black tracking-tight text-[#ff2d87] lowercase">
              yathra
            </span>
            <span className="font-display text-2xl sm:text-3xl font-black px-3 py-1 rounded-xl bg-[#fcc30b] text-zinc-950 shadow-xs">
              {edition.shortYear}
            </span>
          </div>
          <span className="font-label text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-400 block">
            A Million Dollar Journey
          </span>
        </div>

        {/* Yathra '25 grouped classification */}
        {edition.groupedPartners && (
          <div className="space-y-16">
            {edition.groupedPartners.map((group) => (
              <div key={group.title} className="text-center">
                <h3 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-zinc-950 mb-8">
                  {group.title}
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                  {group.items.map((item, idx) => (
                    <CenterSpreadLogo
                      key={item.name}
                      idx={idx}
                      total={group.items.length}
                      reduced={reduced}
                    >
                      <div
                        className="h-24 sm:h-28 px-4 flex items-center justify-center"
                        title={item.name}
                      >
                        <Image
                          src={item.src}
                          alt={item.name}
                          width={240}
                          height={110}
                          className={`${
                            item.isCompact
                              ? "max-h-18 sm:max-h-22 max-w-[140px] sm:max-w-[170px]"
                              : "max-h-14 sm:max-h-16 max-w-[170px] sm:max-w-[210px]"
                          } w-auto h-auto object-contain`}
                        />
                      </div>
                    </CenterSpreadLogo>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Yathra '26 flat unboxed partner grid spreading outward from center */}
        {edition.flatPartners && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 sm:gap-14 items-center justify-items-center">
            {edition.flatPartners.map((partner, idx) => (
              <CenterSpreadLogo
                key={partner.name}
                idx={idx}
                total={edition.flatPartners!.length}
                reduced={reduced}
              >
                <div
                  className="h-28 sm:h-34 w-full flex items-center justify-center p-2 hover:scale-105 transition-transform"
                  title={partner.name}
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={300}
                    height={130}
                    className={`${
                      partner.type === "square"
                        ? "max-h-20 sm:max-h-24 max-w-[150px] sm:max-w-[180px]"
                        : partner.type === "compact"
                        ? "max-h-18 sm:max-h-22 max-w-[170px] sm:max-w-[200px]"
                        : partner.type === "xwide"
                        ? "max-h-12 sm:max-h-15 max-w-[210px] sm:max-w-[260px]"
                        : "max-h-15 sm:max-h-18 max-w-[190px] sm:max-w-[240px]"
                    } w-auto h-auto object-contain`}
                  />
                </div>
              </CenterSpreadLogo>
            ))}
          </div>
        )}
      </section>

      {/* ─────────────────── LIQUID GLASS LIGHTBOX MODAL ─────────────────── */}
      {previewIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-3xl p-4 sm:p-8"
          onClick={() => setPreviewIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 flex items-center justify-between z-50 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-label text-xs font-bold uppercase tracking-widest text-[#ff2d87] bg-white/12 backdrop-blur-2xl px-3.5 py-1.5 rounded-full border border-white/25">
                Moment {previewIndex + 1} of {edition.gallery.length}
              </span>
              <span className="text-xs sm:text-sm font-semibold hidden sm:inline text-white/90">
                {edition.gallery[previewIndex].location}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              aria-label="Close preview"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-2xl border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Previous / Next Buttons */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex(
                (prev) => (prev! - 1 + edition.gallery.length) % edition.gallery.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-2.5 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/12 hover:bg-white/25 text-white backdrop-blur-2xl border border-white/30 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex((prev) => (prev! + 1) % edition.gallery.length);
            }}
            aria-label="Next photo"
            className="absolute right-2.5 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/12 hover:bg-white/25 text-white backdrop-blur-2xl border border-white/30 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Main Image Card */}
          <div
            className="relative w-full max-w-4xl aspect-[4/3] sm:aspect-[16/10] max-h-[52vh] sm:max-h-[66vh] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/30 shadow-2xl bg-white/5"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={edition.gallery[previewIndex].src}
              alt={edition.gallery[previewIndex].title}
              fill
              priority
              sizes="90vw"
              className="object-cover"
            />
          </div>

          {/* Caption + Enlarged Active Thumbnail Dock */}
          <div
            className="absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-8 flex flex-col items-center gap-3 z-50 pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center bg-gradient-to-b from-white/20 via-white/12 to-white/8 backdrop-blur-3xl px-5 py-3 rounded-2xl sm:rounded-3xl border border-white/35 max-w-xl pointer-events-auto shadow-lg">
              <h3 className="font-display text-sm sm:text-lg font-bold text-white tracking-tight">
                {edition.gallery[previewIndex].title}
              </h3>
              <p className="text-[11px] sm:text-xs text-white/90 mt-0.5 line-clamp-1">
                {edition.gallery[previewIndex].desc}
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto bg-gradient-to-b from-white/18 to-white/8 backdrop-blur-3xl p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-white/30 overflow-x-auto max-w-full min-h-[52px] sm:min-h-[64px]">
              {edition.gallery.map((thumb, tIdx) => {
                const isSelected = previewIndex === tIdx;
                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => setPreviewIndex(tIdx)}
                    aria-label={`Select moment ${tIdx + 1}`}
                    className={`relative overflow-hidden transition-all duration-300 ease-out cursor-pointer shrink-0 border ${
                      isSelected
                        ? "w-16 h-10 sm:w-20 sm:h-12 rounded-xl ring-2 ring-[#ff2d87] border-white/90 opacity-100 shadow-[0_4px_20px_rgba(255,45,135,0.5)] z-10"
                        : "w-10 h-6.5 sm:w-12 sm:h-7.5 rounded-lg border-white/20 opacity-40 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function CenterSpreadLogo({
  children,
  idx,
  total,
  reduced,
}: {
  children: React.ReactNode;
  idx: number;
  total: number;
  reduced: boolean;
}) {
  if (reduced) return <div className="w-full flex justify-center">{children}</div>;

  const mid = (total - 1) / 2;
  const dirX = (idx - mid) * -14;

  return (
    <motion.div
      initial={{ opacity: 0, x: dirX, scale: 0.85 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.abs(idx - mid) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex justify-center"
    >
      {children}
    </motion.div>
  );
}
