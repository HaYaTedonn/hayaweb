"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function Voices() {
  const { t } = useLocale();
  const { items } = t.voices;

  return (
    <section className="border-t border-subtle bg-subtle/30 py-28 md:py-40">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">{t.voices.eyebrow}</p>
              <h2 className="mt-6 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
                {t.voices.title}
              </h2>
              <p className="mt-6 max-w-2xl text-sm md:text-base leading-relaxed text-foreground/80">
                {t.voices.intro}
              </p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:max-w-xs md:text-right">
              {t.voices.sideNote}
            </p>
          </div>
        </Reveal>

        {items.length === 0 ? (
          <Reveal delay={0.12}>
            <div className="mt-16 rounded-sm border border-dashed border-foreground/15 bg-background/60 p-10 md:p-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {t.voices.emptyLabel}
              </p>
              <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-foreground/80">
                {t.voices.emptyText}
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 md:grid-cols-2">
            {items.map((v, i) => (
              <Reveal
                as="li"
                key={`${v.role}-${i}`}
                delay={i * 0.1}
                y={24}
                className="bg-background p-10 md:p-12"
              >
                <blockquote className="editorial-pullquote not-italic !my-0 !max-w-none">
                  {v.quote}
                </blockquote>
                <p className="editorial-pullquote-attribution mt-8">
                  {v.role}
                  <span className="ml-3 text-faint">— {v.context}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
