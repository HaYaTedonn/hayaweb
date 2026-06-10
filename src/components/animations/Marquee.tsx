"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  items: readonly string[];
  duration?: number;
  className?: string;
  separator?: string;
};

export function Marquee({ items, duration = 38, className, separator = "✦" }: Props) {
  const sequence = items.flatMap((item) => [item, separator]).slice(0, -1);
  // Skew wrapper — GSAP leans the whole strip in proportion to scroll
  // velocity for a kinetic, momentum-driven feel, then eases back to rest.
  // The skew lives on this wrapper so it never fights the CSS translate that
  // drives the loop itself.
  const skewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = skewRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const setSkew = gsap.quickTo(el, "skewX", {
      duration: 0.6,
      ease: "power3.out",
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const skew = gsap.utils.clamp(-10, 10, self.getVelocity() / 260);
        setSkew(skew);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div
      className={cn(
        "group relative overflow-hidden border-y border-subtle bg-background py-6 md:py-7",
        className,
      )}
      role="presentation"
      aria-hidden="true"
    >
      {/* Edge fades — let the strip dissolve into the page rather than hard-cut. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-28" />

      <div ref={skewRef} className="w-max will-change-transform">
        <div
          className="flex w-max gap-10 motion-safe:animate-[marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused]"
          style={
            {
              "--marquee-duration": `${duration}s`,
            } as React.CSSProperties
          }
        >
          {/* Duplicate sequence twice for seamless loop */}
          {[0, 1].map((iter) => (
            <ul
              key={iter}
              className="flex shrink-0 items-center gap-10"
              aria-hidden={iter === 1 ? "true" : undefined}
            >
              {sequence.map((item, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: sequence is a fixed derivation of a constant list
                <li
                  key={`${iter}-${i}`}
                  className={cn(
                    "shrink-0 font-mono text-[12px] uppercase tracking-[0.28em] text-foreground/70",
                    item === separator && "text-faint",
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
