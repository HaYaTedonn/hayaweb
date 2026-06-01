"use client";

import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroShader } from "@/components/webgl/HeroShader";
import { useLocale } from "@/lib/i18n";

export function Hero() {
  const { t, mounted } = useLocale();
  // SSR fallback to JA
  const tt = mounted
    ? t
    : {
        hero: {
          eyebrow: "/ hayaweb — 鈴木 颯 / Hayate Suzuki",
          line1: "一人で、",
          line2: "立ち上げ切る。",
          sub: "要件定義から運用まで。 ゲーム / Web / 組込、5年の経験で、 事業の立ち上げを最短距離で形にします。",
          en1: "Build it solo.",
          en2: "Ship it fast.",
          cta: "案件のご相談はこちら",
          scroll: "Scroll",
        },
      };

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <HeroShader />

      <Container className="relative flex flex-1 flex-col justify-between pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="flex animate-[fade-in_1.2s_ease-out_both] items-start justify-between gap-4 [animation-delay:0.2s] opacity-0">
          <p className="eyebrow">{tt.hero.eyebrow}</p>
          <AvailabilityBadge />
        </div>

        <Parallax y={-90} opacityEnd={0.35} className="-ml-1">
          <h1 className="text-display font-medium">
            <RevealLines
              key={`${tt.hero.line1}-${tt.hero.line2}`}
              lines={[
                <span key="l1" className="block text-[clamp(3.25rem,11.5vw,10.5rem)]">
                  {tt.hero.line1}
                </span>,
                <span key="l2" className="block text-[clamp(3.25rem,11.5vw,10.5rem)]">
                  {tt.hero.line2}
                </span>,
              ]}
              baseDelay={0.15}
              stagger={0.16}
            />
          </h1>

          <Reveal delay={0.55} y={20} className="mt-10">
            <div className="grid gap-6 md:grid-cols-12">
              <p className="md:col-span-7 max-w-xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
                {tt.hero.sub}
              </p>
              <p className="md:col-span-5 md:col-start-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:self-end">
                {tt.hero.en1}
                <br />
                {tt.hero.en2}
              </p>
            </div>
          </Reveal>
        </Parallax>

        <Reveal delay={0.75} y={16}>
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <MagneticButton href="/contact">{tt.hero.cta}</MagneticButton>
            <ScrollHint label={tt.hero.scroll} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ScrollHint({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
      <span
        aria-hidden="true"
        className="block h-px w-14 origin-left bg-faint motion-safe:animate-[fade-in_1s_ease-out_1s_both]"
      />
      {label}
    </div>
  );
}
