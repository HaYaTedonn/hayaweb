"use client";

import { useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { theme, toggle, mounted } = useTheme();

  // Render an aria-hidden placeholder until hydrated to avoid mismatch
  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-8 w-8"
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        if ("startViewTransition" in document) {
          (document as Document & {
            startViewTransition: (cb: () => void) => unknown;
          }).startViewTransition(() => toggle());
        } else {
          toggle();
        }
      }}
      aria-label={isDark ? "ライトモードに切替" : "ダークモードに切替"}
      title={isDark ? "ライトモードに切替" : "ダークモードに切替"}
      className="relative flex h-8 w-8 items-center justify-center rounded-full text-foreground/80 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
    >
      <SunIcon className={isDark ? "scale-0 opacity-0" : "scale-100 opacity-100"} />
      <MoonIcon className={isDark ? "scale-100 opacity-100" : "scale-0 opacity-0"} />
    </button>
  );
}

function SunIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="18"
      height="18"
      className={`absolute transition-all duration-500 ease-[var(--ease-out-expo)] ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="18"
      height="18"
      className={`absolute transition-all duration-500 ease-[var(--ease-out-expo)] ${className}`}
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
