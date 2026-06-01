import type { MetadataRoute } from "next";
import { enAvailablePaths } from "@/lib/locale-config";
import { siteUrl } from "@/lib/site";
import { caseStudies } from "@/lib/works";

export const dynamic = "force-static";

type Entry = {
  url: string;
  lastModified: Date;
  changeFrequency: "monthly" | "yearly" | "weekly";
  priority: number;
};

const jaOnlyPaths: { path: string; freq: Entry["changeFrequency"]; prio: number }[] = [
  { path: "/journal", freq: "weekly", prio: 0.7 },
  { path: "/journal/how-i-built-hayaweb", freq: "yearly", prio: 0.65 },
  { path: "/journal/freelance-contracts", freq: "yearly", prio: 0.65 },
  { path: "/journal/webgl-hero-shader", freq: "yearly", prio: 0.65 },
];

// Bilingual paths: prio map
const bilingualPrios: Record<string, { freq: Entry["changeFrequency"]; prio: number }> = {
  "/": { freq: "monthly", prio: 1.0 },
  "/about": { freq: "monthly", prio: 0.9 },
  "/works": { freq: "monthly", prio: 0.9 },
  "/services": { freq: "monthly", prio: 0.8 },
  "/contact": { freq: "yearly", prio: 0.7 },
  "/ask": { freq: "monthly", prio: 0.55 },
  "/playground": { freq: "monthly", prio: 0.55 },
  "/lab/particles": { freq: "monthly", prio: 0.5 },
  "/now": { freq: "weekly", prio: 0.6 },
  "/uses": { freq: "monthly", prio: 0.5 },
  "/colophon": { freq: "monthly", prio: 0.6 },
  "/offline": { freq: "yearly", prio: 0.1 },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: Entry[] = [];

  // Bilingual: emit JA + EN
  for (const path of enAvailablePaths) {
    const meta = bilingualPrios[path];
    if (!meta) continue;
    entries.push({
      url: `${siteUrl}${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency: meta.freq,
      priority: meta.prio,
    });
    entries.push({
      url: `${siteUrl}/en${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency: meta.freq,
      priority: meta.prio * 0.95,
    });
  }

  // JA-only
  for (const e of jaOnlyPaths) {
    entries.push({
      url: `${siteUrl}${e.path}`,
      lastModified: now,
      changeFrequency: e.freq,
      priority: e.prio,
    });
  }

  // Case study slugs (JA only)
  for (const c of caseStudies) {
    entries.push({
      url: `${siteUrl}/works/${c.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.75,
    });
  }

  return entries;
}
