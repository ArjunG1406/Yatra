"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import { useDataSaver, useReducedMotionPref } from "../core/hooks";

/**
 * BackgroundVideo:
 * Muted looping event footage (loaded only near viewport, paused off-screen,
 * faded smoothly near the loop point, rotated upright if needed).
 * Automatically falls back to the high-resolution still photo on reduced-motion,
 * Data Saver mode, or when no video asset is provided.
 */
export function BackgroundVideo({
  src,
  poster,
  alt,
  rotate = false,
  className = "",
}: {
  src?: string;
  poster: string;
  alt: string;
  rotate?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const nearViewport = useInView(wrapRef, { once: true, margin: "300px" });
  const visible = useInView(wrapRef, { amount: 0.05 });
  const reduced = useReducedMotionPref();
  const saveData = useDataSaver();
  const [fadingLoop, setFadingLoop] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const allowVideo = Boolean(src) && !reduced && !saveData;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !allowVideo) return;

    if (visible) {
      vid.play().catch(() => {
        // Autoplay may be blocked by browser policy; still poster remains visible
      });
    } else {
      vid.pause();
    }
  }, [visible, allowVideo]);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    const remaining = vid.duration - vid.currentTime;
    setFadingLoop(remaining < 0.45);
  };

  return (
    <div ref={wrapRef} className={`relative w-full h-full overflow-hidden bg-zinc-950 ${className}`}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
      />

      {allowVideo && nearViewport && src && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={(e) => {
            setVideoReady(true);
            if (visible) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            rotate ? "rotate-90 scale-[1.78]" : ""
          } ${videoReady && !fadingLoop ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
