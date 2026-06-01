"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
  addLocalePrefix,
  enAvailablePaths,
  getLocaleFromPath,
  stripLocalePrefix,
  useLocale,
} from "@/lib/i18n";

export function LocaleToggle() {
  const pathname = usePathname() ?? "/";
  const locale = getLocaleFromPath(pathname);
  const { t } = useLocale();

  const basePath = stripLocalePrefix(pathname);
  const jaHref = basePath;
  const enHref = addLocalePrefix(basePath, "en");
  const enAvailable = enAvailablePaths.has(basePath);

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-px overflow-hidden rounded-full border border-foreground/15 p-0.5 font-mono text-[10px] uppercase tracking-[0.18em]"
    >
      <Link
        href={jaHref}
        aria-current={locale === "ja" ? "page" : undefined}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "ja"
            ? "bg-foreground text-inverse"
            : "text-muted hover:text-foreground",
        )}
      >
        JA
      </Link>
      {enAvailable ? (
        <Link
          href={enHref}
          aria-current={locale === "en" ? "page" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            locale === "en"
              ? "bg-foreground text-inverse"
              : "text-muted hover:text-foreground",
          )}
        >
          EN
        </Link>
      ) : (
        <span
          aria-disabled="true"
          title={t.toggle.enNotAvailable}
          className="rounded-full px-2.5 py-1 text-faint cursor-not-allowed"
        >
          EN
        </span>
      )}
    </div>
  );
}
