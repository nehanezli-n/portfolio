"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<"default" | "pointer" | "drag">("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;

    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='drag']")) {
        setCursorVariant("drag");
      } else if (target.closest("a, button, [role='button'], input, textarea, select")) {
        setCursorVariant("pointer");
      } else {
        setCursorVariant("default");
      }
    };

    const onLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, prefersReduced]);

  if (!enabled || prefersReduced) return null;

  const scale =
    cursorVariant === "drag" ? 2.2 : cursorVariant === "pointer" ? 1.65 : 1;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[2px]"
      style={{
        x: springX,
        y: springY,
        width: 24,
        height: 24,
        background:
          "radial-gradient(circle, rgba(145, 63, 240, 0.42) 0%, rgba(112, 41, 217, 0.16) 55%, rgba(0, 0, 0, 0) 75%)",
      }}
      animate={{ scale, opacity: 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
    />
  );
}
