"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function OfflineBody() {
  const { t } = useLocale();
  return (
    <section className="flex min-h-svh items-center pt-32 pb-32">
      <Container>
        <p className="eyebrow">{t.offline.eyebrow}</p>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7rem)] font-medium">
          {t.offline.title}
        </h1>
        <p className="mt-12 max-w-xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
          {t.offline.sub}
        </p>
        <div className="mt-14">
          <Button href="/">{t.offline.back}</Button>
        </div>
      </Container>
    </section>
  );
}
