"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

export function Stance() {
  const { t } = useLocale();

  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{t.about.stanceEyebrow}</p>
            <h2 className="md:col-span-9 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              <Phrases text={t.about.stanceTitle} />
            </h2>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 md:grid-cols-2">
          <Reveal delay={0.05} className="bg-background p-10 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              {t.about.stanceWill}
            </p>
            <ul className="mt-8 space-y-4 text-base md:text-lg leading-snug">
              {t.about.stanceWillItems.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 inline-block h-px w-6 shrink-0 bg-foreground"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.18} className="bg-background p-10 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              {t.about.stanceWont}
            </p>
            <ul className="mt-8 space-y-4 text-base md:text-lg leading-snug text-muted">
              {t.about.stanceWontItems.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 inline-block h-px w-6 shrink-0 bg-faint"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
