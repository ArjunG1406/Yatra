import React from "react";
import Link from "next/link";

export function Logo({
  inverted = false,
  size = "md",
  href = "/",
}: {
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
}) {
  const textSize =
    size === "sm"
      ? "text-xl sm:text-2xl"
      : size === "lg"
      ? "text-4xl sm:text-6xl"
      : "text-2xl sm:text-3xl";

  const yearSize =
    size === "sm"
      ? "text-[11px] sm:text-xs"
      : size === "lg"
      ? "text-base sm:text-xl"
      : "text-xs sm:text-sm";

  return (
    <Link
      href={href}
      aria-label="Yathra ’27 — home"
      className="group inline-flex items-baseline leading-none focus:outline-none"
    >
      <span
        className={`font-display ${textSize} font-black tracking-[-0.06em] uppercase transition-colors ${
          inverted ? "text-white" : "text-zinc-950"
        }`}
      >
        Yathra
      </span>
      <span
        className={`font-display ml-0.5 font-black ${yearSize}`}
        style={{ color: "#ff2d87" }}
      >
        ’27
      </span>
    </Link>
  );
}
