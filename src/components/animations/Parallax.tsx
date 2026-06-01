"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  children: ReactNode;
  /** Vertical translate at scroll end, in pixels. Positive = upward drift. */
  y?: number;
  /** Opacity at scroll end. 1 = stay solid. */
  opacityEnd?: number;
  className?: string;
  /** Start/end offsets passed straight to ScrollTrigger. */
  start?: string;
  end?: string;
};

/**
 * Scroll-linked vertical parallax wrapper. Movement is scrubbed (not
 * triggered once), so the element drifts in proportion to scroll position.
 * Hero usage: title drifts up as user scrolls, shader stays put.
 */
export function Parallax({
  children,
  y = -80,
  opacityEnd = 1,
  className,
  start = "top top",
  end = "bottom top",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y,
        opacity: opacityEnd,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, opacityEnd, start, end]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
