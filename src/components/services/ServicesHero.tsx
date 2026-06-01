"use client";

import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

const fallback = {
  services: {
    eyebrow: "[ 03 / Services ]",
    title: "Services",
    sub: "業務委託、請負、スポット相談。要件定義から運用まで、一人で立ち上げ切るための3つの関わり方をご用意しています。事業フェーズや課題の輪郭に合わせて、最適な形を一緒に決めましょう。",
    pickShape: "Pick the shape\nthat fits your stage.",
  },
};

export function ServicesHero() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;

  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{tt.services.eyebrow}</p>
          <p className="eyebrow hidden md:block">3 ways to work together</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {tt.services.title}
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {tt.services.sub}
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end whitespace-pre-line">
            {tt.services.pickShape}
          </p>
        </div>
      </Container>
    </section>
  );
}
