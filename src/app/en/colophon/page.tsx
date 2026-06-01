import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Colophon",
  description:
    "How hayaweb.jp is built: the technologies used, the design decisions, performance, accessibility, and why each choice was made.",
  openGraph: {
    locale: "en_US",
    title: "Colophon — hayaweb",
    description: "The stack behind hayaweb.jp and the reasoning behind each choice.",
  },
  alternates: {
    canonical: `${siteUrl}/en/colophon`,
    languages: {
      "ja-JP": `${siteUrl}/colophon`,
      en: `${siteUrl}/en/colophon`,
      "x-default": `${siteUrl}/colophon`,
    },
  },
};

type Tech = { name: string; why: string; version?: string };
type Group = { label: string; items: Tech[] };

const stack: Group[] = [
  {
    label: "Framework",
    items: [
      {
        name: "Next.js 16",
        version: "16.2.6",
        why: "App Router / RSC / static export / dynamic-static switching in one codebase. Turbopack-by-default lifts the dev experience too.",
      },
      {
        name: "React 19",
        version: "19.2.4",
        why: "Full use of Server Components, useActionState, and Suspense.",
      },
      {
        name: "TypeScript",
        version: "5.x",
        why: "Strict mode for type safety. Most accidental bugs die at the type level.",
      },
    ],
  },
  {
    label: "Styling",
    items: [
      {
        name: "Tailwind CSS v4",
        version: "4.x",
        why: "Tokens declared with @theme, made dynamic through CSS variables. Dark mode via @custom-variant.",
      },
      {
        name: "Design Tokens",
        why: "The whole site is built on seven tones: background / foreground / subtle / muted / faint / accent / inverse.",
      },
      {
        name: "Inter + Noto Sans JP + JetBrains Mono",
        why: "Self-hosted via next/font/google, zero CLS. Mixed JP/Latin tightened with font-feature-settings: 'palt'.",
      },
    ],
  },
  {
    label: "Animation",
    items: [
      {
        name: "Motion (formerly Framer Motion)",
        version: "12.x",
        why: "Declarative animation — Reveal / RevealLines / MobileMenu / CommandPalette. Honors OS settings via `useReducedMotion`.",
      },
      {
        name: "GSAP",
        version: "3.x",
        why: "Reserved for heavier ScrollTrigger orchestration. On the bench for now.",
      },
      {
        name: "Lenis",
        version: "1.x",
        why: "Inertial scrolling. Scroll-position reset on route changes is implemented too.",
      },
      {
        name: "View Transitions API",
        why: "document.startViewTransition for route changes and ⌘K theme switching. Cross-fades handled in CSS.",
      },
    ],
  },
  {
    label: "WebGL",
    items: [
      {
        name: "OGL",
        version: "1.x",
        why: "Lighter than Three.js. The home hero's abstract shader (Simplex Noise + fBm) in 300 lines, reacting to theme changes via uniforms.",
      },
    ],
  },
  {
    label: "UX / Command",
    items: [
      {
        name: "cmdk",
        version: "1.x",
        why: "Foundation of the ⌘K command palette. Same lineage as Linear / Vercel. Fully ARIA-equipped.",
      },
      {
        name: "next-view-transitions",
        version: "0.x",
        why: "Integrates View Transitions into Next.js App Router client navigation.",
      },
    ],
  },
  {
    label: "SEO / Metadata",
    items: [
      {
        name: "next/og (ImageResponse)",
        why: "OG images generated dynamically at 1200×630. Twitter Cards reuse the same URL.",
      },
      {
        name: "MetadataRoute",
        why: "sitemap.xml / robots.txt / manifest.webmanifest generated type-safely in TypeScript.",
      },
      {
        name: "JSON-LD",
        why: "schema.org/Person + WebSite embedded via an inline script.",
      },
    ],
  },
  {
    label: "Accessibility",
    items: [
      {
        name: "SkipLink",
        why: "Tab focus reveals 'skip to main content.' Screen-reader friendly.",
      },
      {
        name: "ARIA + Landmarks",
        why: "header / main / footer / nav / dialog kept semantic. aria-current / aria-expanded / aria-modal in use.",
      },
      {
        name: "Reduced Motion",
        why: "prefers-reduced-motion honored across Motion / WebGL / Marquee / fade-ins.",
      },
    ],
  },
  {
    label: "Tooling",
    items: [
      {
        name: "Biome",
        version: "2.x",
        why: "Linter + formatter in one tool. Faster than ESLint + Prettier.",
      },
      {
        name: "Turbopack",
        why: "Default for both dev and build on Next.js 16. Boots faster than Webpack.",
      },
    ],
  },
  {
    label: "Deployment",
    items: [
      {
        name: "Vercel (future production)",
        why: "Next.js's native environment. Edge / RSC / ISR planned.",
      },
      {
        name: "Onamae.com shared server (interim)",
        why: "Static export + basePath via STAGE=onamae. MIME / noindex controlled in .htaccess.",
      },
    ],
  },
];

const principles = [
  {
    no: "01",
    title: "Speed is design",
    desc: "Push first paint toward effectively zero. WebP for heavy images, font-display: swap, JS kept minimal.",
  },
  {
    no: "02",
    title: "Motion with restraint",
    desc: "Animation serves attention, not decoration. Zero motion when reduced-motion is set.",
  },
  {
    no: "03",
    title: "Typography first",
    desc: "Information design lives in typography. Decoration minimal, discipline maximal.",
  },
  {
    no: "04",
    title: "Keyboard-first",
    desc: "⌘K / Tab / Esc. Every feature reachable without leaving the keyboard.",
  },
  {
    no: "05",
    title: "Documented decisions",
    desc: "Write down why each choice was made. This page is the practice itself.",
  },
];

export default function ColophonPageEn() {
  return (
    <>
      <Hero />
      <Stack />
      <Principles />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Colophon ]</p>
          <p className="eyebrow hidden md:block">How this site was built</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          Colophon
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            hayaweb.jp was designed and built from scratch — no templates, no no-code. This page
            lists every technology used and the reasoning behind each choice. Nothing hidden.
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end">
            Every choice
            <br />
            is on the table.
          </p>
        </div>
      </Container>
    </section>
  );
}

function Stack() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <Reveal>
          <p className="eyebrow">[ Stack ]</p>
          <h2 className="mt-6 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            Stack &amp; why each choice was made.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24 md:space-y-32">
          {stack.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.04} y={20}>
              <div className="grid gap-10 border-t border-subtle pt-12 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {String(gi + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight leading-tight">
                    {group.label}
                  </h3>
                </header>

                <ul className="md:col-span-9 space-y-8">
                  {group.items.map((item) => (
                    <li key={item.name} className="grid gap-3 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-5">
                        <p className="text-lg md:text-xl font-medium tracking-tight">{item.name}</p>
                        {item.version ? (
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                            v{item.version}
                          </p>
                        ) : null}
                      </div>
                      <p className="md:col-span-7 text-base leading-relaxed text-foreground/85">
                        {item.why}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Principles() {
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <p className="eyebrow">[ Principles ]</p>
          <h2 className="mt-6 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            Design principles.
          </h2>
        </Reveal>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.no} delay={i * 0.06} className="bg-background p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                / {p.no}
              </p>
              <h3 className="mt-6 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Cta() {
  return (
    <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
      <Container>
        <Reveal>
          <p className="eyebrow">[ → / Next ]</p>
          <p className="mt-10 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            How this site is built is how I work.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">Start a conversation</Button>
            <Button href="/about" variant="minimal">
              Read About
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
