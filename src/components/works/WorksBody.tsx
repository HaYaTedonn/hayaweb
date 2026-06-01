"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { CaseVisual } from "@/components/works/CaseVisual";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";
import { caseStudies } from "@/lib/works";

export function WorksBody() {
  return (
    <>
      <WorksHero />
      <WorksGrid />
    </>
  );
}

function WorksHero() {
  const { t } = useLocale();
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{t.works.eyebrow}</p>
          <p className="eyebrow hidden md:block">
            {caseStudies.length.toString().padStart(2, "0")} {t.works.casesLabel}
          </p>
        </div>

        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {t.works.title}
        </h1>

        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {t.works.sub}
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end whitespace-pre-line">
            {t.works.sideNote}
          </p>
        </div>
      </Container>
    </section>
  );
}

function WorksGrid() {
  const { t, locale } = useLocale();
  return (
    <section className="pt-20 pb-32 md:pt-28 md:pb-48">
      <Container>
        <ul className="grid gap-px overflow-hidden rounded-sm bg-subtle md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.12} y={32}>
              <Link
                href={`/works/${c.slug}`}
                className="group relative block h-full bg-background p-8 md:p-12"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    Case {c.no}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    {c.period}
                  </span>
                </div>

                <div className="mt-10">
                  <CaseVisual
                    accent={c.accent}
                    label={c.category}
                    viewTransitionName={`case-visual-${c.slug}`}
                  />
                </div>

                <div className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    {c.category}
                  </p>
                  <h2 className="mt-4 text-2xl md:text-[28px] font-medium tracking-tight leading-[1.25] text-balance">
                    {c.title.jp}
                  </h2>
                  <p className="mt-3 text-sm text-muted">{c.title.en}</p>

                  <p className="mt-6 max-w-md text-sm leading-relaxed text-foreground/80">
                    {c.summary}
                  </p>

                  {locale === "en" ? (
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                      ⚠ Case study details in Japanese only
                    </p>
                  ) : null}
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-subtle pt-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    {c.role}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[13px] font-medium">
                    {t.works.readCase}
                    <span aria-hidden="true" className="arrow-nudge">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
