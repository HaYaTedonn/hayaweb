"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/lib/i18n";

// 受付状況。手動更新。
const status: "open" | "limited" | "closed" = "limited";

const dotConfig = {
  open: { dot: "bg-emerald-500", pulse: "bg-emerald-500/40" },
  limited: { dot: "bg-amber-500", pulse: "bg-amber-500/40" },
  closed: { dot: "bg-foreground/40", pulse: "bg-foreground/10" },
} as const;

type Props = {
  className?: string;
  variant?: "inline" | "pill";
};

export function AvailabilityBadge({ className, variant = "pill" }: Props) {
  const { t, mounted } = useLocale();
  const s = dotConfig[status];

  // SSR fallback
  const label = mounted ? t.badge[status] : "Limited slots";
  const window = mounted ? t.badge.window : "2026 Q3 – Q4";

  if (variant === "inline") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted",
          className,
        )}
      >
        <Dot dot={s.dot} pulse={s.pulse} />
        <span>{label}</span>
        <span className="text-faint">/ {window}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-foreground/15 bg-background/70 px-3.5 py-1.5 backdrop-blur-sm font-mono text-[11px] uppercase tracking-[0.18em]",
        className,
      )}
      role="status"
    >
      <Dot dot={s.dot} pulse={s.pulse} />
      <span className="text-foreground/85">{label}</span>
      <span className="text-faint">/ {window}</span>
    </span>
  );
}

function Dot({ dot, pulse }: { dot: string; pulse: string }) {
  return (
    <span aria-hidden="true" className="relative inline-flex h-2 w-2">
      <span
        className={cn(
          "absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping",
          pulse,
        )}
      />
      <span className={cn("relative inline-flex h-2 w-2 rounded-full", dot)} />
    </span>
  );
}
