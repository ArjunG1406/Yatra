"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PARTNERS_26, SponsorLogo } from "@/lib/content";
import { Kicker, Magnetic, RevealText, VelocityMarquee } from "../ui/motion";

const FIRST_ROW = PARTNERS_26.slice(0, 8);
const SECOND_ROW = PARTNERS_26.slice(8);

const FIRST_LOOP = [...FIRST_ROW, ...FIRST_ROW];
const SECOND_LOOP = [...SECOND_ROW, ...SECOND_ROW];

function PartnerLogoCard({ partner }: { partner: SponsorLogo }) {
  return (
    <div
      className="mx-3 sm:mx-4 h-24 sm:h-28 w-44 sm:w-52 rounded-2xl border border-zinc-200 bg-white px-5 py-3 flex items-center justify-center shadow-2xs hover:border-[#ff2d87]/60 transition-colors"
      title={partner.name}
    >
      <Image
        src={partner.src}
        alt={partner.name}
        width={220}
        height={100}
        className={`${
          partner.type === "square"
            ? "max-h-14 sm:max-h-16 max-w-[110px]"
            : partner.type === "compact"
            ? "max-h-13 sm:max-h-15 max-w-[125px]"
            : partner.type === "xwide"
            ? "max-h-9 sm:max-h-10 max-w-[165px]"
            : "max-h-11 sm:max-h-13 max-w-[150px]"
        } w-auto h-auto object-contain`}
      />
    </div>
  );
}

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="w-full bg-white text-zinc-950 py-20 sm:py-28 border-b border-zinc-200 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-12 sm:mb-16 text-center">
        <Kicker className="mb-3 justify-center">Partners & Ecosystem</Kicker>
        <RevealText
          text="Official Partners & Sponsors"
          as="h2"
          className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950 justify-center"
        />
        <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-xl mx-auto">
          Backed by national innovation networks, corporate leaders, and student incubation ecosystems.
        </p>
      </div>

      {/* Two VelocityMarquee logo rows moving calmly and seamlessly in opposite directions */}
      <div className="space-y-4 sm:space-y-5">
        <VelocityMarquee baseVelocity={-1.1}>
          {FIRST_LOOP.map((partner, idx) => (
            <PartnerLogoCard key={`${partner.name}-${idx}`} partner={partner} />
          ))}
        </VelocityMarquee>

        <VelocityMarquee baseVelocity={1.1}>
          {SECOND_LOOP.map((partner, idx) => (
            <PartnerLogoCard key={`${partner.name}-${idx}`} partner={partner} />
          ))}
        </VelocityMarquee>
      </div>

      {/* Magnetic View All Sponsors & Benefits button */}
      <div className="mt-14 flex justify-center px-5">
        <Magnetic>
          <Link
            href="/partners"
            data-cursor="Open"
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-zinc-950 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#ff2d87] transition-all shadow-sm hover:shadow-md"
          >
            <span>View All Sponsors & Benefits</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
