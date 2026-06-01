import { cn } from "@/lib/cn";

type Accent = "warm" | "cool" | "iron" | "sage" | "paper" | "slate";

type Props = {
  accent: Accent;
  label?: string;
  className?: string;
  /** Used to morph the same visual across routes via the View Transitions API. */
  viewTransitionName?: string;
};

const ACCENT_GRADIENT_LIGHT: Record<Accent, string> = {
  warm: "from-[#f5e8de] via-[#e8dcd0] to-[#d6c8b8]",
  cool: "from-[#e1e6ec] via-[#d4dae2] to-[#c0c6cf]",
  iron: "from-[#dde0e3] via-[#c4c9cf] to-[#9aa2ab]",
  sage: "from-[#e6ebe2] via-[#d4ddce] to-[#b6c2ad]",
  paper: "from-[#f3efe7] via-[#e6e1d4] to-[#cfc8b6]",
  slate: "from-[#dadfe6] via-[#bcc4cf] to-[#8d97a3]",
};

const ACCENT_GRADIENT_DARK: Record<Accent, string> = {
  warm: "dark:from-[#221b14] dark:via-[#2a221a] dark:to-[#332921]",
  cool: "dark:from-[#161a20] dark:via-[#1b2028] dark:to-[#222934]",
  iron: "dark:from-[#1a1c20] dark:via-[#22252b] dark:to-[#2b2f36]",
  sage: "dark:from-[#171c18] dark:via-[#1d231e] dark:to-[#252c26]",
  paper: "dark:from-[#1e1a14] dark:via-[#26211a] dark:to-[#2e2820]",
  slate: "dark:from-[#161a1f] dark:via-[#1d222a] dark:to-[#252b34]",
};

export function CaseVisual({ accent, label, className, viewTransitionName }: Props) {
  const accentStyles = `${ACCENT_GRADIENT_LIGHT[accent]} ${ACCENT_GRADIENT_DARK[accent]}`;

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-subtle",
        className,
      )}
      style={viewTransitionName ? { viewTransitionName } : undefined}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br",
          accentStyles,
        )}
        aria-hidden="true"
      />

      {/* Grid pattern */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${accent}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-foreground/15"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${accent})`} />
      </svg>

      {/* Abstract shapes */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="text-foreground/12">
          <rect x="120" y="120" width="540" height="320" fill="currentColor" />
          <rect
            x="220"
            y="220"
            width="540"
            height="320"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="900"
            y="160"
            width="380"
            height="240"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="980" y="240" width="380" height="240" fill="currentColor" opacity="0.5" />
          <circle cx="1300" cy="720" r="180" fill="currentColor" opacity="0.4" />
          <line
            x1="120"
            y1="780"
            x2="1480"
            y2="780"
            stroke="currentColor"
            strokeWidth="1"
          />
        </g>
      </svg>

      {label ? (
        <span className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
          {label}
        </span>
      ) : null}
    </div>
  );
}
