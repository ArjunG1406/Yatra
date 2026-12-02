"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/constants/social";
import { VenueMap } from "../ui/VenueMap";
import { Magnetic } from "../ui/motion";

export function Footer() {
  const [revealMode, setRevealMode] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setRevealMode(window.innerWidth >= 1024 && window.innerHeight >= 860);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`w-full bg-zinc-950 text-white border-t border-white/10 ${
        revealMode ? "lg:sticky lg:bottom-0 lg:z-0" : "relative z-10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff2d87]">
              Hult Prize · UCEK
            </span>
            <span className="text-white/20">•</span>
            <span className="font-label text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              A Million Dollar Journey
            </span>
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#ff2d87] hover:bg-[#ff2d87] text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </Magnetic>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 border-b border-white/10">
          {/* Column 1: Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff2d87] block">
              01 // Navigate
            </span>
            <div className="flex flex-col gap-2">
              {[
                { label: "About Initiative", href: "/#about" },
                { label: "Past Chapters", href: "/#editions" },
                { label: "17 UN SDGs", href: "/#theme" },
                { label: "4-Stage Roadmap", href: "/#how-it-works" },
                { label: "Yathra ’26 Archive", href: "/yatra26" },
                { label: "Yathra ’25 Archive", href: "/yatra25" },
                { label: "Partner Benefits", href: "/partners" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white transition-colors w-fit"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#ff2d87] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Email & Socials */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff2d87] block mb-3">
                02 // Connect
              </span>
              <p className="text-sm font-semibold text-white">
                University College of Engineering Kariavattom (UCEK)
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                University of Kerala Campus, Thiruvananthapuram
              </p>
              <a
                href="mailto:hultprizeucek@gmail.com"
                className="inline-block mt-4 text-sm font-bold text-white underline decoration-[#ff2d87] underline-offset-4 hover:text-[#ff2d87] transition-colors"
              >
                hultprizeucek@gmail.com
              </a>
            </div>

            <div>
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 block mb-2.5">
                Official Channels
              </span>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-300 hover:border-[#ff2d87] hover:bg-[#ff2d87] hover:text-white transition-colors"
                  >
                    <item.icon size={16} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Embedded Venue Map */}
          <div className="md:col-span-5">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff2d87] block mb-3">
              03 // Finale Location
            </span>
            <VenueMap />
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="pt-8 pb-4 overflow-hidden select-none">
          <div className="font-display font-black uppercase tracking-[-0.06em] leading-[0.86] text-[clamp(3.2rem,14vw,11.5rem)] text-white flex items-baseline justify-between">
            <span>YATHRA</span>
            <span style={{ color: "#ff2d87" }}>’27</span>
          </div>
        </div>

        {/* Legal strip */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 font-label text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          <p>© 2027 Yathra · Hult Prize UCEK. All rights reserved.</p>
          <p>4 Milestone Stages · Travancore Hall, Technopark</p>
        </div>
      </div>
    </footer>
  );
}
