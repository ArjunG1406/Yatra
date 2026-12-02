"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "motion/react";
import { useHasMouse, useReducedMotionPref } from "../core/hooks";

/**
 * Kicker: small uppercase monospace eyebrow above section headings.
 */
export function Kicker({
  children,
  className = "",
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`font-label inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] ${
        light ? "text-pink-200" : "text-[#ff2d87]"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          light ? "bg-white" : "bg-[#ff2d87]"
        }`}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

/**
 * RevealText: words rise smoothly from behind an overflow mask.
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useReducedMotionPref();
  const words = text.split(" ");

  return (
    <Tag aria-label={text} className={className}>
      <span ref={ref} className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
        {words.map((word, idx) => (
          <span key={idx} className="inline-block overflow-hidden align-top">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: "105%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : undefined}
              transition={{
                duration: reduced ? 0 : 0.65,
                delay: reduced ? 0 : delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * FadeUp: fades and slides content upward when entering the viewport.
 */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotionPref();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Parallax: translates vertically at its own rate while scrolling.
 */
export function Parallax({
  children,
  offset = 40,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/**
 * ParallaxImage: image gently drifts inside its cropped frame, with optional clip-path wipe reveal.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[16/10]",
  wipe = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  wipe?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      initial={
        wipe && !reduced
          ? { clipPath: "inset(14% 0% 14% 0% round 20px)", opacity: 0.4 }
          : undefined
      }
      animate={
        wipe && inView && !reduced
          ? { clipPath: "inset(0% 0% 0% 0% round 20px)", opacity: 1 }
          : undefined
      }
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative w-full h-[116%] -top-[8%]"
        style={reduced ? undefined : { y }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * VelocityMarquee: continuous horizontal marquee whose speed and direction react to scroll velocity.
 */
export function VelocityMarquee({
  children,
  baseVelocity = -36,
  className = "",
}: {
  children: React.ReactNode;
  baseVelocity?: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-3, 0, 3]);
  const reduced = useReducedMotionPref();
  const directionFactor = useRef(baseVelocity < 0 ? -1 : 1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const dt = Math.min(delta / 1000, 0.05);
    const vf = velocityFactor.get();
    if (vf < -0.1) directionFactor.current = baseVelocity < 0 ? 1 : -1;
    else if (vf > 0.1) directionFactor.current = baseVelocity < 0 ? -1 : 1;

    const speed = Math.abs(baseVelocity) * (1 + Math.abs(vf) * 0.8);
    let next = baseX.get() + directionFactor.current * speed * dt;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (reduced) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="flex w-max items-center">{children}</div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden select-none ${className}`}>
      <motion.div className="flex w-max items-center" style={{ x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Counter: counts smoothly from 0 to target value when visible.
 */
export function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotionPref();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduced]);

  return (
    <span ref={ref}>
      {prefix}
      {reduced ? value : display}
      {suffix}
    </span>
  );
}

/**
 * ScrubText: lights up words progressively as the user scrolls past the paragraph.
 */
export function ScrubText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.42"],
  });

  const words = text.split(" ");

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.8 / words.length);
        return (
          <ScrubWord key={idx} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrubWord>
        );
      })}
    </p>
  );
}

function ScrubWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {children}
    </motion.span>
  );
}

/**
 * Magnetic: element subtly leans toward the cursor on fine-pointer devices.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hasMouse = useHasMouse();
  const reduced = useReducedMotionPref();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  if (!hasMouse || reduced) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        x.set(dx * strength);
        y.set(dy * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * RollText: text rolls upward cleanly on hover.
 */
export function RollText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`group/roll relative inline-block overflow-hidden leading-none ${className}`}>
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="block absolute inset-x-0 top-full text-[#ff2d87] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:-translate-y-full"
      >
        {text}
      </span>
    </span>
  );
}
