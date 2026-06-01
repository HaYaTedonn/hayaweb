"use client";

import Link from "next/link";
import { type ComponentProps, type ReactNode, useRef } from "react";
import { cn } from "@/lib/cn";
import { useLocalizedHref } from "@/lib/i18n";

type Variant = "primary" | "ghost";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  strength?: number;
} & Omit<ComponentProps<"a">, "href">;

const variantStyles: Record<Variant, string> = {
  primary: "bg-foreground text-inverse hover:bg-foreground/90 px-7 py-4 rounded-full",
  ghost:
    "border border-foreground/15 text-foreground hover:border-foreground hover:bg-foreground hover:text-inverse px-7 py-4 rounded-full",
};

export function MagneticButton({
  children,
  href,
  variant = "primary",
  className,
  arrow = true,
  strength = 0.35,
  ...props
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const localize = useLocalizedHref();

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
    inner.style.transform = `translate3d(${x * strength * 0.6}px, ${y * strength * 0.6}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    const inner = innerRef.current;
    if (el) el.style.transform = "";
    if (inner) inner.style.transform = "";
  };

  const base =
    "group inline-flex items-center gap-3 text-[13px] font-medium tracking-tight transition-transform duration-500 ease-[var(--ease-out-expo)] will-change-transform motion-reduce:transform-none";

  const content = (
    <span
      ref={innerRef}
      className="inline-flex items-center gap-3 transition-transform duration-500 ease-[var(--ease-out-expo)] motion-reduce:transform-none"
    >
      <span>{children}</span>
      {arrow ? (
        <span aria-hidden="true" className="arrow-nudge">
          →
        </span>
      ) : null}
    </span>
  );

  const classes = cn(base, variantStyles[variant], className);

  if (href) {
    return (
      <Link
        ref={ref}
        href={localize(href)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={classes}
      >
        {content}
      </Link>
    );
  }
  return (
    <a ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className={classes} {...props}>
      {content}
    </a>
  );
}
