"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useHasMouse, useReducedMotionPref } from "./hooks";

/**
 * Custom pink dot + trailing ring cursor.
 * Active only on mouse/fine-pointer devices when reduced motion is off.
 * Reads `data-cursor="View|Drag|Open"` on hovered elements.
 */
export function Cursor() {
  const hasMouse = useHasMouse();
  const reduced = useReducedMotionPref();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState<string>("");

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const ringX = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!hasMouse || reduced) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
      const linkEl = target.closest("a, button, [role='button']");

      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor") || "");
        setInteractive(true);
      } else if (linkEl) {
        setLabel("");
        setInteractive(true);
      } else {
        setLabel("");
        setInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [hasMouse, reduced, mx, my]);

  if (!hasMouse || reduced || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Center crisp pink dot */}
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2d87]"
        style={{ x: mx, y: my }}
      />

      {/* Trailing outer ring + optional label (View / Drag / Open) */}
      <motion.div
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? "h-16 w-16 bg-[#ff2d87] border-[#ff2d87] text-white shadow-[0_8px_24px_rgba(255,45,135,0.35)]"
            : interactive
            ? "h-11 w-11 border-[#ff2d87] bg-[#ff2d87]/10"
            : "h-7 w-7 border-[#ff2d87]/55 bg-transparent"
        }`}
        style={{ x: ringX, y: ringY }}
      >
        {label && (
          <span className="font-label text-[10px] font-bold uppercase tracking-widest text-white">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
