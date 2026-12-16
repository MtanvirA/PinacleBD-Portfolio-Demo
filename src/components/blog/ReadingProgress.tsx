"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-20 z-30 h-[3px] bg-[var(--border-subtle)]"
    >
      <motion.div
        className="h-full origin-left bg-[var(--color-orange)]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
