import { cn } from "@/lib/cn";

type Props = {
  items: readonly string[];
  duration?: number;
  className?: string;
  separator?: string;
};

export function Marquee({
  items,
  duration = 38,
  className,
  separator = "✦",
}: Props) {
  const sequence = items.flatMap((item, i) => [item, separator]).slice(0, -1);

  return (
    <div
      className={cn(
        "group relative overflow-hidden border-y border-subtle bg-background py-6 md:py-7",
        className,
      )}
      role="presentation"
      aria-hidden="true"
    >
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
  );
}
