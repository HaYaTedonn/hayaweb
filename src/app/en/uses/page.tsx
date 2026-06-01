import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "The hardware, editors, tools, and services I develop with. Published for transparency.",
  openGraph: {
    locale: "en_US",
    title: "Uses — hayaweb",
    description: "Hardware, editors, tools, and services I rely on for work.",
  },
  alternates: {
    canonical: `${siteUrl}/en/uses`,
    languages: {
      "ja-JP": `${siteUrl}/uses`,
      en: `${siteUrl}/en/uses`,
      "x-default": `${siteUrl}/uses`,
    },
  },
};

type Tool = { name: string; note?: string };
type Group = { label: string; items: Tool[] };

const groups: Group[] = [
  {
    label: "Hardware",
    items: [
      { name: 'MacBook Pro 16" (M3 Max)', note: "Main development machine" },
      { name: 'Studio Display 27"', note: "External monitor; color accuracy matters" },
      { name: "HHKB Professional HYBRID Type-S", note: "Main keyboard" },
      { name: "MX Master 3S", note: "External mouse" },
      { name: 'iPad Pro 12.9"', note: "Native-app testing / review" },
    ],
  },
  {
    label: "Editor / IDE",
    items: [
      { name: "Cursor", note: "Main editor; VS Code extension ecosystem intact" },
      { name: "Xcode", note: "Swift / iOS / iPadOS development" },
      { name: "TablePlus", note: "DB client" },
    ],
  },
  {
    label: "Terminal & Shell",
    items: [
      { name: "Ghostty", note: "GPU-driven, fast terminal" },
      { name: "zsh + Starship", note: "Prompt" },
      { name: "mise", note: "Language version management (Node/Ruby/Python)" },
    ],
  },
  {
    label: "Design / Spec",
    items: [
      { name: "Figma", note: "UI design & mockups" },
      { name: "Excalidraw", note: "Architecture diagrams & rough flows" },
      { name: "tldraw", note: "Whiteboard discussions" },
    ],
  },
  {
    label: "Project / Comms",
    items: [
      { name: "Linear", note: "Task management; used for solo work too" },
      { name: "Notion", note: "Knowledge / meeting notes / proposals" },
      { name: "Slack / Discord", note: "Per client, used as fits" },
      { name: "Cron / Notion Calendar", note: "Scheduling" },
    ],
  },
  {
    label: "DevOps / Infra",
    items: [
      { name: "GitHub + Actions", note: "Source control / CI/CD" },
      { name: "Vercel", note: "Hosting for Next.js projects" },
      { name: "Cloudflare", note: "DNS / CDN / R2" },
      { name: "AWS (EC2, RDS, S3)", note: "Business-system workloads" },
    ],
  },
  {
    label: "Languages & Frameworks",
    items: [
      { name: "TypeScript / JavaScript", note: "Primary" },
      { name: "PHP / Laravel", note: "Heavily used on client work" },
      { name: "React / Next.js / Inertia.js", note: "Frontend" },
      { name: "Swift / SwiftUI", note: "iPad apps" },
      { name: "MySQL / PostgreSQL", note: "RDB" },
    ],
  },
  {
    label: "Browser",
    items: [
      { name: "Chrome (incl. Canary)", note: "Primary testing" },
      { name: "Arc", note: "Secondary" },
      { name: "Safari Technology Preview", note: "iOS / Safari testing" },
    ],
  },
] as const;

export default function UsesPageEn() {
  return (
    <>
      <Hero />
      <Groups />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Uses ]</p>
          <p className="eyebrow hidden md:block">What I work with</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">Uses</h1>
        <p className="mt-12 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
          The hardware, editors, tools, and services I rely on for work. Tool choices reveal habits,
          so I publish this as a window into the engineering culture I bring.
        </p>
      </Container>
    </section>
  );
}

function Groups() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <div className="space-y-16 md:space-y-24">
          {groups.map((g, gi) => (
            <Reveal key={g.label} delay={gi * 0.04} y={20}>
              <div className="grid gap-8 border-t border-subtle pt-10 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {String(gi + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                    {g.label}
                  </h2>
                </header>
                <ul className="md:col-span-9 space-y-5">
                  {g.items.map((item) => (
                    <li key={item.name} className="grid gap-2 md:grid-cols-12 md:gap-8">
                      <p className="md:col-span-5 text-base font-medium tracking-tight">
                        {item.name}
                      </p>
                      {item.note ? (
                        <p className="md:col-span-7 text-sm leading-relaxed text-muted">
                          {item.note}
                        </p>
                      ) : null}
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
          <p className="mt-10 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
            Love talking tools? Setup consults welcome too.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">Let's talk</Button>
            <Button href="/now" variant="minimal">
              Read Now
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
