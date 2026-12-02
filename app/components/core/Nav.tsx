"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { socialLinks } from "@/constants/social";
import { Logo } from "../ui/Logo";
import { Magnetic, RollText } from "../ui/motion";
import { useReducedMotionPref } from "./hooks";

export function Nav() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const reduced = useReducedMotionPref();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const menuOpen = openAtPath === pathname;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 160 && latest > prev + 6) {
      setHidden(true);
    } else if (latest < prev - 4 || latest <= 80) {
      setHidden(false);
    }
  });

  // Prevent scroll when full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Thin pink scroll progress bar across the top */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#ff2d87] origin-left z-[90] pointer-events-none"
        style={reduced ? { scaleX: 1, opacity: 0.4 } : { scaleX: scrollYProgress }}
      />

      {/* Floating pill navigation */}
      <motion.header
        initial={false}
        animate={hidden && !menuOpen ? { y: -110, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3.5 sm:top-5 inset-x-0 z-[80] flex justify-center px-3 sm:px-6 pointer-events-none"
      >
        <div
          className={`pointer-events-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-5 py-2.5 rounded-full border transition-all duration-300 w-full max-w-4xl ${
            scrolled
              ? "bg-white/88 backdrop-blur-2xl border-zinc-200/90 shadow-[0_14px_40px_rgba(9,9,11,0.10)]"
              : "bg-white/75 backdrop-blur-xl border-zinc-200/70 shadow-[0_8px_28px_rgba(9,9,11,0.06)]"
          }`}
        >
          <Logo size="sm" />

          {/* Desktop links with rolling hover text */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700 hover:text-zinc-950 transition-colors py-1"
              >
                <RollText text={item.label} />
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Magnetic>
              <Link
                href="/partners"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#ff2d87] transition-colors shadow-xs"
                data-cursor="Open"
              >
                <span>Sponsor Yathra</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpenAtPath((v) => (v === pathname ? null : pathname))}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 hover:border-[#ff2d87] hover:text-[#ff2d87] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] bg-zinc-950 text-white flex flex-col justify-between px-6 pt-24 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#ff2d87] mb-2">
                Navigation
              </span>
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpenAtPath(null)}
                    className="font-display text-3xl font-black uppercase tracking-tight text-white hover:text-[#ff2d87] transition-colors inline-flex items-center gap-3 py-1"
                  >
                    <span className="font-label text-xs text-zinc-500">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              ))}

              <div className="mt-4 pt-5 border-t border-white/15 flex gap-3">
                <Link
                  href="/yatra26"
                  onClick={() => setOpenAtPath(null)}
                  className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:border-[#ff2d87]"
                >
                  Yathra ’26
                </Link>
                <Link
                  href="/yatra25"
                  onClick={() => setOpenAtPath(null)}
                  className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:border-[#ff2d87]"
                >
                  Yathra ’25
                </Link>
              </div>
            </nav>

            <div>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-zinc-400 block mb-3">
                Official Channels
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#ff2d87] hover:text-[#ff2d87] transition-colors"
                  >
                    <item.icon size={18} />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
