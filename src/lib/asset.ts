// Asset path helper.
// When deployed under a basePath (e.g. /hayaweb on お名前.com), `next/image` with
// `unoptimized: true` does NOT auto-prefix string src. This helper makes it explicit.
//
// NEXT_PUBLIC_BASE_PATH is injected by next.config.ts based on STAGE.

const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefix a public-folder asset path with the deployment basePath.
 * Use for static src in <img>, <Image>, etc.
 */
export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${prefix}${path}`;
}
