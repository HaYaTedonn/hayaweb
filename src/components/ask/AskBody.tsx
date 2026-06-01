"use client";

import { AskChat } from "@/components/ask/AskChat";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function AskBody() {
  const { t } = useLocale();
  return (
    <>
      <section className="pt-32 md:pt-40">
        <Container>
          <div className="flex items-start justify-between">
            <p className="eyebrow">{t.ask.eyebrow}</p>
            <p className="eyebrow hidden md:block">{t.ask.sideNote}</p>
          </div>
          <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
            {t.ask.title}
          </h1>
          <p className="mt-12 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {t.ask.sub}
          </p>
        </Container>
      </section>

      <section className="pt-16 pb-32 md:pt-20 md:pb-44">
        <Container>
          <AskChat />
        </Container>
      </section>
    </>
  );
}
