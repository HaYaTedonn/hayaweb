"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/i18n";

// Pages that are EN routes but contain JP-only sub-content (e.g. /en/about has JP story).
// On these pages, surface a banner so EN visitors aren't surprised.
const jaOnlyContentPaths: ReadonlySet<string> = new Set([
  "/en/about",
  "/en/works",
  "/en/ask",
]);

export function LangBanner() {
  const pathname = usePathname() ?? "/";
  const { t } = useLocale();

  if (!jaOnlyContentPaths.has(pathname)) return null;

  return (
    <div className="border-b border-amber-500/30 bg-amber-50/60 dark:bg-amber-900/15">
      <div className="container-main flex items-center gap-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
        <span aria-hidden="true">⚠</span>
        <span>{t.langBanner.text}</span>
      </div>
    </div>
  );
}
