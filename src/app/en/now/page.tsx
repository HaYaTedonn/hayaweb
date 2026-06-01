import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Now",
  description:
    "What I'm doing right now — active projects, what I'm learning, and this season's focus. Last updated 2026-05-29.",
  openGraph: {
    locale: "en_US",
    title: "Now — hayaweb",
    description: "What I'm working on, reading, and thinking about right now.",
  },
  alternates: {
    canonical: `${siteUrl}/en/now`,
    languages: {
      "ja-JP": `${siteUrl}/now`,
      en: `${siteUrl}/en/now`,
      "x-default": `${siteUrl}/now`,
    },
  },
};

const lastUpdated = "2026-05-29";

const sections = [
  {
    no: "01",
    label: "Working on",
    jp: "Active projects",
    items: [
      "Frontend refactor on a nursing-care product (PHP/Laravel + React + Inertia.js)",
      "Bringing in-house process-improvement tooling in-house, and its operations design",
      "hayaweb.jp custom-domain migration and Stage 2 (Resend integration) prep",
    ],
  },
  {
    no: "02",
    label: "Reading & learning",
    jp: "Currently studying",
    items: [
      "Practical caching strategies for React Server Components",
      "Whether to fully adopt Cache Components (Next.js 16+)",
      "Cross-document use of the View Transitions API",
      "Putting construction-industry workflows into words (consolidating project know-how)",
    ],
  },
  {
    no: "03",
    label: "Thinking about",
    jp: "Open questions",
    items: [
      "When to incorporate, as a step beyond sole proprietorship",
      "The optimal mix between client work and in-house product",
      "How to build long-term partnership models with clients",
    ],
  },
  {
    no: "04",
    label: "Not doing",
    jp: "Saying no to",
    items: [
      "Taking on additional on-site SES contracts",
      "Contracts that assume nighttime on-call standby",
      "Projects that can't be discussed end-to-end over Slack",
    ],
  },
] as const;

export default function NowPageEn() {
  return (
    <>
      <Hero />
      <Sections />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Now ]</p>
          <p className="eyebrow hidden md:block">Updated {lastUpdated.replaceAll("-", ".")}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">Now</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            This page only states what I'm doing right now — not portfolio past, not roadmap future,
            just the present. It follows the{" "}
            <a
              href="https://nownownow.com/about"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
            >
              now page
            </a>{" "}
            convention.
          </p>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <AvailabilityBadge variant="inline" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Sections() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <div className="space-y-20 md:space-y-28">
          {sections.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.05}>
              <div className="grid gap-8 border-t border-subtle pt-12 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {s.no}
                  </p>
                  <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight">
                    {s.label}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{s.jp}</p>
                </header>
                <ul className="md:col-span-8 space-y-4 text-base md:text-lg leading-snug text-foreground/90">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-3 inline-block h-px w-5 shrink-0 bg-foreground/50"
                      />
                      <span>{item}</span>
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

function Cta() {
  return (
    <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
      <Container>
        <Reveal>
          <p className="eyebrow">[ → / Next ]</p>
          <p className="mt-10 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            When the timing fits, inquiries are always welcome.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">Start a conversation</Button>
            <Button href="/uses" variant="minimal">
              See Uses
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
