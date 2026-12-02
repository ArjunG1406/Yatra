"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Coins,
  Wheat,
  HeartPulse,
  GraduationCap,
  Scale,
  Droplets,
  Zap,
  Briefcase,
  Cpu,
  Target,
  Building2,
  Recycle,
  Leaf,
  Waves,
  Trees,
  ShieldCheck,
  Handshake,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SDGS, SDGItem } from "@/lib/content";
import { Kicker, Parallax, RevealText } from "../ui/motion";
import { useHasMouse, useReducedMotionPref } from "../core/hooks";

const ICON_MAP: Record<SDGItem["iconKey"], React.ComponentType<{ className?: string }>> = {
  coins: Coins,
  wheat: Wheat,
  heartPulse: HeartPulse,
  graduationCap: GraduationCap,
  scale: Scale,
  droplets: Droplets,
  zap: Zap,
  briefcase: Briefcase,
  cpu: Cpu,
  target: Target,
  building: Building2,
  recycle: Recycle,
  leaf: Leaf,
  waves: Waves,
  trees: Trees,
  shieldCheck: ShieldCheck,
  handshake: Handshake,
};

type TileItem =
  | { kind: "sdg"; sdg: SDGItem }
  | { kind: "yours" };

const ALL_TILES: TileItem[] = [
  ...SDGS.map((sdg) => ({ kind: "sdg" as const, sdg })),
  { kind: "yours" as const },
];

export function SdgSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileSliderRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  const slideMobile = (dir: "left" | "right") => {
    if (!mobileSliderRef.current) return;
    const step = 265;
    mobileSliderRef.current.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Three columns at different speeds on desktop
  const col1Y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [45, -45]);

  const col1 = ALL_TILES.filter((_, i) => i % 3 === 0);
  const col2 = ALL_TILES.filter((_, i) => i % 3 === 1);
  const col3 = ALL_TILES.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="theme"
      ref={sectionRef}
      className="relative overflow-hidden bg-white text-zinc-950 py-20 sm:py-28 px-5 sm:px-8 border-b border-zinc-200"
    >
      {/* Drifting giant "17" outline watermark */}
      <Parallax
        offset={75}
        className="pointer-events-none hidden sm:block absolute -top-6 right-4 lg:right-12 z-0 select-none"
      >
        <span className="font-display text-[220px] lg:text-[320px] font-black leading-none text-outline opacity-45">
          17
        </span>
      </Parallax>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14 sm:mb-16">
          <Kicker className="mb-3">Challenge Track</Kicker>
          <RevealText
            text="Unlimited: 17 UN SDGs"
            as="h2"
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950"
          />
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-xl leading-relaxed">
            Any sector, any business model — so long as your venture creates measurable social or environmental impact aligned with the UN Sustainable Development Goals.
          </p>
        </div>

        {/* Desktop: 3 columns moving at different parallax speeds */}
        <div className="hidden lg:grid grid-cols-3 gap-5 items-start">
          <motion.div style={reduced ? undefined : { y: col1Y }} className="space-y-5">
            {col1.map((tile, i) => (
              <SdgTile key={tile.kind === "sdg" ? tile.sdg.number : `yours-${i}`} tile={tile} />
            ))}
          </motion.div>

          <motion.div style={reduced ? undefined : { y: col2Y }} className="space-y-5 pt-8">
            {col2.map((tile, i) => (
              <SdgTile key={tile.kind === "sdg" ? tile.sdg.number : `yours-${i}`} tile={tile} />
            ))}
          </motion.div>

          <motion.div style={reduced ? undefined : { y: col3Y }} className="space-y-5 pt-2">
            {col3.map((tile, i) => (
              <SdgTile key={tile.kind === "sdg" ? tile.sdg.number : `yours-${i}`} tile={tile} />
            ))}
          </motion.div>
        </div>

        {/* Mobile & Tablet Horizontal Slide Carousel */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              Slide to explore 18 tracks →
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slideMobile("left")}
                aria-label="Previous SDG tracks"
                className="h-9 w-9 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-700 hover:border-[#ff2d87] hover:text-[#ff2d87] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => slideMobile("right")}
                aria-label="Next SDG tracks"
                className="h-9 w-9 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-700 hover:border-[#ff2d87] hover:text-[#ff2d87] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={mobileSliderRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth pb-3 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {ALL_TILES.map((tile, i) => (
              <div
                key={tile.kind === "sdg" ? tile.sdg.number : `yours-${i}`}
                className="w-[248px] sm:w-[270px] shrink-0 snap-start"
              >
                <SdgTile tile={tile} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SdgTile({ tile }: { tile: TileItem }) {
  const hasMouse = useHasMouse();
  const reduced = useReducedMotionPref();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const isYours = tile.kind === "yours";
  const color = isYours ? "#ff2d87" : tile.sdg.color;
  const Icon = isYours ? Sparkles : ICON_MAP[tile.sdg.iconKey];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      onMouseMove={(e) => {
        if (!hasMouse || reduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 10, ry: px * 10 });
      }}
      style={
        hasMouse && !reduced
          ? {
              transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: hovered ? "transform 0.1s ease-out" : "transform 0.35s ease-out",
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl border p-4 sm:p-5 flex flex-col justify-between min-h-[156px] sm:min-h-[176px] transition-colors duration-300 ${
        isYours
          ? "border-[#ff2d87]/50 bg-[#ffe4f0]/60"
          : "border-zinc-200 bg-white hover:border-transparent"
      }`}
    >
      {/* Colour flood fill on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ backgroundColor: color }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="px-2.5 py-0.5 rounded-md font-label text-[10px] font-bold uppercase tracking-wider text-white transition-colors"
          style={{ backgroundColor: hovered ? "rgba(0,0,0,0.22)" : color }}
        >
          {isYours ? "Track 18 · Yours" : `SDG ${tile.sdg.number}`}
        </span>

        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
          style={{
            color: hovered ? "#ffffff" : color,
            backgroundColor: hovered ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.03)",
          }}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="relative z-10 mt-4">
        <h3 className="font-display text-sm sm:text-base font-extrabold text-zinc-950 group-hover:text-white transition-colors leading-snug">
          {isYours ? "Your Wildcard SDG Idea" : tile.sdg.title}
        </h3>
        <p className="mt-1 text-[11px] sm:text-xs text-zinc-500 group-hover:text-white/90 transition-colors leading-snug">
          {isYours
            ? "Combining multiple UN goals? Bring any mission-driven startup concept."
            : tile.sdg.focus}
        </p>
      </div>
    </div>
  );
}
