"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HERO_PHOTOS } from "@/lib/content";
import { useHasMouse, useReducedMotionPref } from "../core/hooks";
import { Magnetic } from "../ui/motion";

const PINK = "#ff2d87";

const DESKTOP_CARD_POSITIONS = [
  { top: "8%", left: "3%", rotate: -6, depth: 18, scrollFactor: -35 },
  { top: "10%", right: "4%", rotate: 5, depth: 24, scrollFactor: -50 },
  { top: "44%", left: "1%", rotate: 4, depth: 14, scrollFactor: 25 },
  { top: "46%", right: "2%", rotate: -5, depth: 20, scrollFactor: 35 },
  { bottom: "8%", left: "9%", rotate: -3, depth: 22, scrollFactor: -25 },
  { bottom: "6%", right: "9%", rotate: 4, depth: 16, scrollFactor: -30 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasMouse = useHasMouse();
  const reduced = useReducedMotionPref();

  // Pointer glow + subtle parallax values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothNormX = useSpring(normX, { stiffness: 120, damping: 24 });
  const smoothNormY = useSpring(normY, { stiffness: 120, damping: 24 });

  const [glowPos, setGlowPos] = useState({ x: 50, y: 40, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const ghostX = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const dollarScrollY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useEffect(() => {
    if (!hasMouse || reduced) return;

    const onMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      const rx = ((e.clientX - rect.left) / rect.width) * 100;
      const ry = ((e.clientY - rect.top) / rect.height) * 100;
      setGlowPos({ x: rx, y: ry, active: true });

      pointerX.set(e.clientX - rect.left);
      pointerY.set(e.clientY - rect.top);
      normX.set((e.clientX - rect.left) / rect.width - 0.5);
      normY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [hasMouse, reduced, pointerX, pointerY, normX, normY]);

  const cardShiftX = useTransform(smoothNormX, [-0.5, 0.5], [-18, 18]);
  const cardShiftY = useTransform(smoothNormY, [-0.5, 0.5], [-14, 14]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative sm:min-h-screen w-full overflow-hidden bg-white text-zinc-950 pt-21 sm:pt-32 pb-10 sm:pb-24 flex flex-col justify-between border-b border-zinc-200"
    >
      {/* Pointer-following soft pink glow */}
      {hasMouse && !reduced && glowPos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,45,135,0.11), transparent 65%)`,
          }}
        />
      )}

      {/* Drifting ghost wordmark */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { x: ghostX }}
        className="pointer-events-none absolute inset-x-0 top-[40%] sm:top-1/2 -translate-y-1/2 z-0 flex justify-center whitespace-nowrap select-none opacity-65"
      >
        <span className="font-display font-black uppercase tracking-[-0.06em] text-[23vw] sm:text-[21vw] leading-none text-outline">
          YATHRA
        </span>
      </motion.div>

      {/* Desktop floating photo collage (6 photos with pointer + scroll parallax) */}
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
        {HERO_PHOTOS.map((photo, idx) => {
          const pos = DESKTOP_CARD_POSITIONS[idx];
          return (
            <HeroPhotoCard
              key={photo.src}
              photo={photo}
              pos={pos}
              cardShiftX={cardShiftX}
              cardShiftY={cardShiftY}
              scrollYProgress={scrollYProgress}
              reduced={reduced}
            />
          );
        })}
      </div>

      {/* Main center hero composition */}
      <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center sm:my-auto pt-1 sm:pt-8">
        {/* Status Pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-6 sm:mb-9 shadow-2xs"
          style={{
            backgroundColor: "#ffe4f0",
            borderColor: "#ffb3d6",
            color: PINK,
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff2d87] animate-pulse" />
          <span className="font-label text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            Hult Prize UCEK · Trusted by 10,000+ Innovators
          </span>
        </motion.div>

        {/* Headline over large springing & floating pink $ */}
        <div className="relative flex flex-col items-center justify-center py-2 sm:py-0">
          {/* Giant springing & floating pink $ centered directly behind headline on all viewports */}
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { y: dollarScrollY }}
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
          >
            <motion.span
              initial={reduced ? false : { scale: 0.35, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 190, damping: 16, delay: 0.12 }}
              className="inline-block"
            >
              <motion.span
                animate={reduced ? undefined : { y: [-8, 8, -8] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="font-display block text-[165px] sm:text-[230px] md:text-[290px] font-black leading-none text-[#ff2d87]/22"
              >
                $
              </motion.span>
            </motion.span>
          </motion.div>

          {/* Masked line reveal headline */}
          <h1
            aria-label="A Million Dollar Journey"
            className="relative z-10 font-hero text-[50px] sm:text-7xl md:text-[88px] lg:text-[98px] font-black tracking-[-0.045em] uppercase leading-[0.94] text-zinc-950"
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                A Million
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-1">
              <motion.span
                className="block text-transparent bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(90deg, #09090b 8%, ${PINK} 82%)`,
                }}
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                Journey
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36 }}
          className="relative z-10 mt-7 sm:mt-8 text-sm sm:text-base md:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed"
        >
          Empowering student social entrepreneurs across India to build, validate, and pitch scalable ventures aligned with the United Nations SDGs.
        </motion.p>

        {/* Explore Yathra CTA with Magnetic hover, marching dashed outline, & self-drawing arrow */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="relative z-20 mt-8 sm:mt-10 flex flex-col items-center"
        >
          <Magnetic>
            <Link
              href="#about"
              data-cursor="Open"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#ff2d87] text-white font-display font-bold text-sm sm:text-base uppercase tracking-wider shadow-[0_14px_34px_rgba(255,45,135,0.35)] hover:brightness-105 active:scale-98 transition-all"
            >
              {/* Marching dashed SVG outline */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] overflow-visible"
              >
                <rect
                  x="1"
                  y="1"
                  width="calc(100% - 2px)"
                  height="calc(100% - 2px)"
                  rx="999"
                  fill="none"
                  stroke={PINK}
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  className="march-outline"
                />
              </svg>

              <span>Explore Yathra</span>
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </Magnetic>

          {/* Self-drawing arrow + handwritten note */}
          <div
            aria-hidden="true"
            className="mt-4 flex items-center gap-2 text-[#ff2d87] font-hand select-none"
          >
            <svg
              className="w-6 h-7 overflow-visible"
              viewBox="0 0 24 28"
              fill="none"
              stroke={PINK}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d="M 12 24 C 10 16, 14 10, 12 5"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.65 }}
              />
              <motion.path
                d="M 6 11 L 12 4 L 18 11"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 1.05 }}
              />
            </svg>
            <span className="text-xl sm:text-2xl font-bold -rotate-2">
              Discover the journey
            </span>
          </div>
        </motion.div>
      </div>

      {/* Auto-scrolling photo strip on phones & tablets (< lg) — non-swipeable clean infinite strip */}
      <div className="lg:hidden relative z-20 mt-10 w-full overflow-hidden pointer-events-none select-none">
        <motion.div
          className="flex w-max gap-3.5 px-4"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          {[...HERO_PHOTOS, ...HERO_PHOTOS].map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className="relative w-48 sm:w-56 aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm shrink-0"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="240px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-label font-bold uppercase tracking-wider bg-black/65 text-white">
                {photo.tag}
              </span>
              <span className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white truncate font-display">
                {photo.title}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function HeroPhotoCard({
  photo,
  pos,
  cardShiftX,
  cardShiftY,
  scrollYProgress,
  reduced,
}: {
  photo: (typeof HERO_PHOTOS)[number];
  pos: (typeof DESKTOP_CARD_POSITIONS)[number];
  cardShiftX: ReturnType<typeof useTransform<number, number>>;
  cardShiftY: ReturnType<typeof useTransform<number, number>>;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduced: boolean;
}) {
  const factor = pos.depth / 20;
  const px = useTransform(cardShiftX, (v) => v * factor);
  const py = useTransform(cardShiftY, (v) => v * factor);
  const sy = useTransform(scrollYProgress, [0, 1], [0, pos.scrollFactor]);

  return (
    <motion.div
      style={{
        top: pos.top,
        bottom: pos.bottom,
        left: pos.left,
        right: pos.right,
        rotate: pos.rotate,
        x: reduced ? 0 : px,
        y: reduced ? 0 : py,
      }}
      className="absolute w-44 xl:w-52 pointer-events-auto"
    >
      <motion.div
        style={reduced ? undefined : { y: sy }}
        whileHover={reduced ? undefined : { scale: 1.05, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-200/90 bg-zinc-100 shadow-[0_18px_40px_rgba(9,9,11,0.12)]"
        data-cursor="View"
      >
        <Image
          src={photo.src}
          alt={photo.title}
          fill
          sizes="220px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-label font-bold uppercase tracking-wider bg-black/65 text-white">
          {photo.tag}
        </span>
        <span className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white truncate font-display">
          {photo.title}
        </span>
      </motion.div>
    </motion.div>
  );
}
