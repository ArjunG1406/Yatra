"use client";

import React, { useRef } from "react";
import { useInView } from "motion/react";
import { MapPin, ArrowUpRight } from "lucide-react";

export const VENUE = {
  name: "Travancore Hall, Technopark",
  city: "Thiruvananthapuram, Kerala",
  query: "Travancore+Hall+Technopark+Thiruvananthapuram+Kerala",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Travancore+Hall+Technopark+Thiruvananthapuram+Kerala",
};

export function VenueMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "240px" });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/15 bg-zinc-900 group"
      data-cursor="Open"
    >
      {inView ? (
        <iframe
          title={`Map of ${VENUE.name}`}
          src={`https://maps.google.com/maps?q=${VENUE.query}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0 grayscale contrast-125 invert opacity-75 group-hover:opacity-90 transition-opacity duration-500"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs font-label text-zinc-500 uppercase tracking-widest">
          Loading Venue Map…
        </div>
      )}

      {/* Pink tint overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-[#ff2d87]/15 mix-blend-multiply"
      />

      {/* Clickable full-overlay link to Google Maps */}
      <a
        href={VENUE.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${VENUE.name} in Google Maps`}
        className="absolute inset-0 z-10"
      />

      {/* Pulsing pink pin */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
        <span className="absolute h-10 w-10 rounded-full bg-[#ff2d87]/40 animate-ping" />
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#ff2d87] text-white shadow-[0_0_20px_rgba(255,45,135,0.8)] border-2 border-white">
          <MapPin className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Bottom venue pill + Directions CTA */}
      <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-xl bg-zinc-950/85 backdrop-blur-md border border-white/15 text-left">
          <span className="font-label text-[9px] font-bold uppercase tracking-widest text-[#ff2d87] block">
            Grand Finale Venue
          </span>
          <span className="text-xs font-semibold text-white truncate block max-w-[190px] sm:max-w-[230px]">
            {VENUE.name}
          </span>
        </div>

        <a
          href={VENUE.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white text-zinc-950 text-[11px] font-bold uppercase tracking-wider hover:bg-[#ff2d87] hover:text-white transition-colors shadow-lg"
        >
          <span>Directions</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
