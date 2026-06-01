"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useLocalizedHref } from "@/lib/i18n";

type ButtonVariant = "primary" | "ghost" | "minimal";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
} & Omit<ComponentProps<"a">, "href">;

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-foreground text-inverse hover:bg-foreground/90 px-7 py-4 rounded-full",
  ghost:
    "border border-foreground/15 text-foreground hover:border-foreground hover:bg-foreground hover:text-inverse px-7 py-4 rounded-full",
  minimal: "text-foreground hover:opacity-60 py-2",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  arrow = true,
  ...props
}: Props) {
  const localize = useLocalizedHref();
  const base =
    "group inline-flex items-center gap-3 text-[13px] font-medium tracking-tight transition-all duration-300 ease-[var(--ease-out-expo)]";

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5"
        >
          →
        </span>
      )}
    </>
  );

  const classes = cn(base, variantStyles[variant], className);

  if (href) {
    return (
      <Link href={localize(href)} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a className={classes} {...props}>
      {content}
    </a>
  );
}
