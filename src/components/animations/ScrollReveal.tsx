"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  text: string;
  className?: string;
  /** Whitespace handling — Japanese needs character-level splits, EN word-level. */
  splitBy?: "word" | "char";
  /** Color at start (faint) and at end (full foreground). */
  fromOpacity?: number;
};

/**
 * Scroll-scrubbed word/char fade-in. As the user scrolls through this
 * paragraph's bounding box, each segment animates from faint to full
 * opacity in sequence. Stays in perfect sync with Lenis-driven scroll.
 */
export function ScrollReveal({
  text,
  className,
  splitBy = "word",
  fromOpacity = 0.18,
}: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  const tokens =
    splitBy === "word"
      ? text.split(/(\s+)/).filter(Boolean)
      : [...text];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.opacity = "1";
      return;
    }

    const targets = Array.from(el.querySelectorAll("[data-token]"));
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: fromOpacity },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [fromOpacity]);

  return (
    <p ref={ref} className={className}>
      {tokens.map((tok, i) => {
        // Preserve whitespace runs as-is (no data-token, no animation target).
        if (splitBy === "word" && /^\s+$/.test(tok)) {
          return <span key={i}>{tok}</span>;
        }
        return (
          <span key={i} data-token className="inline-block">
            {tok}
          </span>
        );
      })}
    </p>
  );
}
