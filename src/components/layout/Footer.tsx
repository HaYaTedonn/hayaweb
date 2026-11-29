"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { asset } from "@/lib/asset";
import { useLocale, useLocalizedHref } from "@/lib/i18n";

const fallback = {
  footer: {
    studio: "Studio",
    work: "Work",
    engineering: "Engineering",
    site: "Site",
    connect: "Connect",
    description:
      "業種も規模も問いません。 Webサイト、業務アプリ、Excelの自動化、AIの活用まで。 小さな困りごとから、ひとりで形にします。",
    location: "Tokyo, JP — Designed & built in-house.",
    copyright: "© 2026 hayaweb. All rights reserved.",
  },
};

const workLinks = [
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const engineeringLinks = [
  { href: "/journal", label: "Journal" },
  { href: "/playground", label: "Playground" },
  { href: "/lab/particles", label: "Lab / Particles" },
  { href: "/colophon", label: "Colophon" },
  { href: "/ask", label: "Ask" },
];

const siteLinks = [
  { href: "/now", label: "Now" },
  { href: "/uses", label: "Uses" },
  { href: "/press-kit", label: "Press Kit" },
  { href: "/feed.xml", label: "RSS" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export function Footer() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;
  const localize = useLocalizedHref();

  return (
    <footer className="border-t border-subtle bg-background">
      <Container className="py-20">
        <div className="grid gap-14 md:grid-cols-12">
          {/* Studio info */}
          <div className="md:col-span-4">
            <p className="eyebrow">/ {tt.footer.studio}</p>
            <p className="mt-5 text-2xl font-medium tracking-tight">hayaweb</p>
            <p className="mt-1 text-sm text-muted">鈴木 颯 / Hayate Suzuki</p>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted">
              {tt.footer.description}
            </p>
          </div>

          {/* Work links — primary path */}
          <div className="md:col-span-2">
            <p className="eyebrow">/ {tt.footer.work}</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {workLinks.map((l) => (
                <li key={l.href}>
                  <Link href={localize(l.href)} className="link-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering — secondary */}
          <div className="md:col-span-3">
            <p className="eyebrow">/ {tt.footer.engineering}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-muted">
              {engineeringLinks.map((l) => (
                <li key={l.href}>
                  <Link href={localize(l.href)} className="link-underline hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect + site meta */}
          <div className="md:col-span-3">
            <p className="eyebrow">/ {tt.footer.connect}</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a href="mailto:h.suzuki.works77@gmail.com" className="link-underline">
                  h.suzuki.works77@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/hayatedonda"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  X / @hayatedonda
                </a>
              </li>
            </ul>

            <p className="eyebrow mt-10">/ {tt.footer.site}</p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <a href={asset(localize(l.href))} className="link-underline hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-subtle pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {tt.footer.copyright}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {tt.footer.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
