"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { useReducedMotionPref } from "./hooks";
import { Magnetic } from "../ui/motion";

export function BackToTop() {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotionPref();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  const checkPastHero = React.useCallback(() => {
    const hero =
      document.getElementById("hero") ??
      document.querySelector("main > section");

    if (hero) {
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= 72);
      return;
    }

    setVisible(window.scrollY > window.innerHeight * 0.72);
  }, []);

  useMotionValueEvent(scrollY, "change", () => {
    checkPastHero();
  });

  useEffect(() => {
    const raf = requestAnimationFrame(checkPastHero);
    window.addEventListener("resize", checkPastHero, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", checkPastHero);
    };
  }, [pathname, checkPastHero]);

  const handleScrollTop = () => {
    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-[72] flex justify-center">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.88 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto"
          >
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={handleScrollTop}
                aria-label="Back to top"
                className="group relative flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-gradient-to-b from-white/80 via-white/60 to-white/45 hover:from-white/95 hover:via-white/80 hover:to-white/65 backdrop-blur-2xl border border-white/85 ring-1 ring-zinc-950/10 text-zinc-950 shadow-[0_14px_38px_rgba(9,9,11,0.18),inset_0_1.5px_2px_rgba(255,255,255,1)] transition-all duration-300 active:scale-95 cursor-pointer select-none"
              >
                {/* Specular liquid glass top highlight streak */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
                />

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff2d87]/15 border border-[#ff2d87]/30 text-[#ff2d87] group-hover:bg-[#ff2d87] group-hover:text-white group-hover:border-[#ff2d87] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
                  <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>

                <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-zinc-950">
                  Back to Top
                </span>
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
