"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { EASE_EDITORIAL } from "./motion-tokens";

interface TextRevealProps {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

export function TextReveal({
  lines,
  as = "h2",
  className,
  delay = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const HeadingTag = as;

  if (prefersReduced) {
    return (
      <HeadingTag className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </HeadingTag>
    );
  }

  return (
    <HeadingTag ref={ref} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "100%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
            transition={{
              duration: 0.56,
              delay: delay + idx * 0.08,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </HeadingTag>
  );
}
