// Locale configuration shared between server (sitemap, metadata) and client (i18n).
// No "use client" — this file is import-safe everywhere.

export type Locale = "ja" | "en";

// Pages where /en/* mirror exists. Long-form JP-content pages (journal articles,
// works case-study details) are intentionally JP-only.
export const enAvailablePaths: ReadonlySet<string> = new Set([
  "/",
  "/about",
  "/works",
  "/services",
  "/contact",
  "/press-kit",
  "/ask",
  "/playground",
  "/lab/particles",
  "/now",
  "/uses",
  "/colophon",
  "/offline",
]);

export function getLocaleFromPath(pathname: string | null | undefined): Locale {
  if (!pathname) return "ja";
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja";
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

export function addLocalePrefix(pathname: string, locale: Locale): string {
  const base = stripLocalePrefix(pathname);
  if (locale === "ja") return base;
  if (base === "/") return "/en";
  return `/en${base}`;
}

/**
 * Localize an internal href for the current locale.
 * - Non-internal hrefs (external URLs, mailto:, #anchors) pass through unchanged.
 * - In EN, paths that have an /en mirror get the /en prefix; JP-only paths
 *   (e.g. /journal, /works/<slug>) stay as-is so the link still resolves.
 * - Idempotent: an already-prefixed /en path normalizes cleanly.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale !== "en") return stripLocalePrefix(href);
  if (!href.startsWith("/")) return href;
  const base = stripLocalePrefix(href);
  return enAvailablePaths.has(base) ? addLocalePrefix(base, "en") : base;
}
