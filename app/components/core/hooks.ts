"use client";

import { useSyncExternalStore } from "react";

function subscribeMediaQuery(query: string, callback: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/**
 * Tracks whether the user prefers reduced motion.
 */
export function useReducedMotionPref(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery("(prefers-reduced-motion: reduce)", cb),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/**
 * True on devices with a fine mouse pointer (excludes touch-only screens).
 */
export function useHasMouse(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery("(hover: hover) and (pointer: fine)", cb),
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false
  );
}

type NetworkInfo = EventTarget & { saveData?: boolean };

/**
 * True when browser Data Saver mode is enabled.
 */
export function useDataSaver(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const nav = navigator as Navigator & { connection?: NetworkInfo };
      nav.connection?.addEventListener?.("change", cb);
      return () => nav.connection?.removeEventListener?.("change", cb);
    },
    () => {
      const nav = navigator as Navigator & { connection?: NetworkInfo };
      return Boolean(nav.connection?.saveData);
    },
    () => false
  );
}
