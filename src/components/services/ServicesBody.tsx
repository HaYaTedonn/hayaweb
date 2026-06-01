"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

export function ServicesBody() {
  return (
    <>
      <ServicesHero />
      <Offerings />
      <Menu />
      <Process />
      <Pricing />
      <Faq />
      <ServicesCta />
    </>
  );
}

function Offerings() {
  const { t } = useLocale();
  return (
    <section className="pt-20 pb-32 md:pt-28 md:pb-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{t.services.offeringsEyebrow}</p>
            <div className="md:col-span-9">
              <h2 className="max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                {t.services.offeringsTitle}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/85">
                {t.services.offeringsSub}
              </p>
            </div>
          </div>
        </Reveal>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.offerings.map((o, i) => (
            <Reveal
              as="li"
              key={o.no}
              delay={i * 0.08}
              y={24}
              className="group relative flex flex-col bg-background p-8 md:p-10"
            >
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                  / {o.no}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {o.label}
                </p>
              </div>

              <h3 className="mt-8 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                {o.jp}
              </h3>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-foreground/80">{o.desc}</p>

              <ul className="mt-8 flex flex-wrap gap-2 border-t border-subtle pt-6">
                {o.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-foreground/10 px-3 py-1 text-[11px] tracking-tight text-foreground/85"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ServicesHero() {
  const { t } = useLocale();
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <p className="eyebrow hidden md:block">{t.services.threeWays}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {t.services.title}
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {t.services.sub}
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end whitespace-pre-line">
            {t.services.pickShape}
          </p>
        </div>
      </Container>
    </section>
  );
}

function Menu() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{t.services.menuEyebrow}</p>
            <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              {t.services.menuTitle}
            </h2>
          </div>
        </Reveal>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.menu.map((m, i) => (
            <Reveal
              as="li"
              key={m.no}
              delay={i * 0.1}
              y={28}
              className="group relative bg-background p-8 md:p-10"
            >
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                  / {m.no}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {m.label}
                </p>
              </div>

              <h2 className="mt-8 text-2xl md:text-[28px] font-medium tracking-tight leading-tight">
                {m.jp}
              </h2>
              <p className="mt-2 text-base md:text-lg font-medium tracking-tight text-foreground/80">
                {m.headline}
              </p>

              <p className="mt-6 text-sm leading-relaxed text-foreground/80">{m.desc}</p>

              <ul className="mt-8 space-y-2.5 text-sm text-foreground/85">
                {m.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 inline-block h-px w-4 shrink-0 bg-foreground/40"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-subtle pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  {t.services.priceLabel}
                </p>
                <p className="mt-3 text-xl font-medium tracking-tight">{m.price}</p>
                <p className="mt-2 text-xs text-muted">{m.pricingNote}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Process() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <div className="grid gap-2 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">{t.services.processEyebrow}</p>
          <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            {t.services.processTitle}
          </h2>
        </div>

        <ol className="mt-20 border-t border-subtle md:mt-28">
          {t.services.processSteps.map((s, i) => (
            <Reveal
              as="li"
              key={s.no}
              delay={i * 0.05}
              y={20}
              className="grid gap-4 border-b border-subtle py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <div className="md:col-span-2 flex items-baseline gap-4">
                <span className="font-mono text-2xl md:text-3xl font-medium tracking-tight tabular-nums">
                  {s.no}
                </span>
              </div>
              <h3 className="md:col-span-4 text-lg md:text-xl font-medium tracking-tight leading-snug">
                {s.title}
              </h3>
              <p className="md:col-span-4 text-sm md:text-base leading-relaxed text-muted">
                {s.desc}
              </p>
              <p className="md:col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:text-right">
                {s.span}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Pricing() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <div className="grid gap-2 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">{t.services.pricingEyebrow}</p>
          <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            {t.services.pricingTitle}
          </h2>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 md:grid-cols-2">
          <div className="bg-background p-10 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              {t.services.pricingIncludes}
            </p>
            <ul className="mt-8 space-y-3 text-base leading-relaxed text-foreground/90">
              {t.services.pricingIncludesItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-background p-10 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              {t.services.pricingExtra}
            </p>
            <ul className="mt-8 space-y-3 text-base leading-relaxed text-muted">
              {t.services.pricingExtraItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
          {t.services.pricingNote}
        </p>
      </Container>
    </section>
  );
}

function Faq() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <div className="grid gap-2 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">{t.services.faqEyebrow}</p>
          <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            {t.services.faqTitle}
          </h2>
        </div>

        <dl className="mt-20 border-t border-subtle md:mt-24">
          {t.services.faqs.map((item, i) => (
            <Reveal
              key={item.q}
              delay={i * 0.05}
              y={16}
              className="grid gap-4 border-b border-subtle py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <dt className="md:col-span-4 text-lg md:text-xl font-medium tracking-tight leading-snug">
                {item.q}
              </dt>
              <dd className="md:col-span-8 text-base md:text-[17px] leading-[1.9] text-foreground/85">
                {item.a}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function ServicesCta() {
  const { t } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <p className="eyebrow">{t.services.ctaEyebrow}</p>
        <p className="mt-10 max-w-4xl text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
          <Phrases text={t.services.ctaTitle} />
        </p>
        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <Button href="/contact">{t.services.ctaContact}</Button>
          <Button href="/works" variant="minimal">
            {t.services.ctaWorks}
          </Button>
        </div>
      </Container>
    </section>
  );
}
