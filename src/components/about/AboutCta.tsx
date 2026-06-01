"use client";

import { GithubActivity } from "@/components/about/GithubActivity";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function AboutCta() {
  return (
    <>
      <GithubActivity />
      <AboutCtaInner />
    </>
  );
}

function AboutCtaInner() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
      <Container>
        <Reveal>
          <p className="eyebrow">{t.about.ctaEyebrow}</p>
          <p className="mt-10 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            {t.about.ctaTitle}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">{t.about.ctaContact}</Button>
            <Button href="/works" variant="minimal">
              {t.about.ctaWorks}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
