"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  lines: ReactNode[];
  baseDelay?: number;
  stagger?: number;
  /** Per-line reveal duration (s). Lower = the (often LCP) text settles sooner. */
  duration?: number;
  className?: string;
  lineClassName?: string;
};

export function RevealLines({
  lines,
  baseDelay = 0.05,
  stagger = 0.12,
  duration = 1.1,
  className,
  lineClassName,
}: Props) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className={lineClassName}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden ${lineClassName ?? ""}`}>
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration,
              delay: baseDelay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block will-change-transform"
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
