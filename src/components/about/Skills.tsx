"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

export function Skills() {
  const { t } = useLocale();

  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{t.about.skillsEyebrow}</p>
            <h2 className="md:col-span-9 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              <Phrases text={t.about.skillsTitle} />
            </h2>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {t.about.skillsGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.07} y={24} className="bg-background p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                / {g.label}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-foreground/10 px-3.5 py-1.5 text-[13px] tracking-tight text-foreground/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
