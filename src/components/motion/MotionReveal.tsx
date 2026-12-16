"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  EASE_EDITORIAL,
  MOTION_DURATION,
  MOTION_VIEWPORT,
} from "./motion-tokens";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface MotionRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  clip?: boolean;
  className?: string;
}

const DIRECTION_OFFSETS: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -20 },
  left: { x: -32, y: 0 },
  right: { x: 32, y: 0 },
  none: { x: 0, y: 0 },
};

export function MotionReveal({
  children,
  direction = "up",
  delay = 0,
  duration = MOTION_DURATION.base,
  clip = false,
  className,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = DIRECTION_OFFSETS[direction];

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        ...(clip ? { clipPath: "inset(8% 0% 0% 0% round 24px)" } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        ...(clip ? { clipPath: "inset(0% 0% 0% 0% round 24px)" } : {}),
      }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
