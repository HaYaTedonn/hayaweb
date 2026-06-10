"use client";

import dynamic from "next/dynamic";
import { Parallax } from "@/components/animations/Parallax";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLocale } from "@/lib/i18n";

// The WebGL field (ogl) is purely decorative and never the LCP element, so it
// is split out of the critical bundle and never server-rendered — keeps `ogl`
// off the initial download path. It also self-defers init until idle.
const HeroShader = dynamic(
  () => import("@/components/webgl/HeroShader").then((m) => m.HeroShader),
  { ssr: false },
);

// The hero entrance runs entirely via CSS keyframes (line-rise / reveal-up in
// globals.css), so it paints at first paint with no JS gating — visible even
// before hydration / on slow networks. motion-safe: respects reduced-motion.
export function Hero() {
  const { t, mounted } = useLocale();
  // SSR fallback to JA
  const tt = mounted
    ? t
    : {
        hero: {
          eyebrow: "/ hayaweb — 鈴木 颯 / Hayate Suzuki",
          line1: "どんな業種でも、",
          line2: "小さな困りごとから。",
          sub: "紙やExcelの手作業、ちょっとした自動化、Webサイトや業務アプリまで。業種も会社の規模も問いません。「こんなこと頼んでいいのかな」と迷うくらいの小さなことから、どうぞ気軽にご相談ください。",
          en1: "Web・アプリ・Excel・AI",
          en2: "業種も規模も、問いません。",
          cta: "まずは気軽に相談する",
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
          <h1 className="text-display text-cjk-wrap font-medium">
            <span key={tt.hero.line1} className="block overflow-hidden">
              <span className="block text-[clamp(2rem,8.5vw,8.2rem)] motion-safe:animate-[line-rise_0.85s_var(--ease-out-expo)_0.08s_both]">
                {tt.hero.line1}
              </span>
            </span>
            <span key={tt.hero.line2} className="block overflow-hidden">
              <span className="block text-[clamp(2rem,8.5vw,8.2rem)] motion-safe:animate-[line-rise_0.85s_var(--ease-out-expo)_0.2s_both]">
                {tt.hero.line2}
              </span>
            </span>
          </h1>

          <div className="mt-10 motion-safe:animate-[reveal-up_0.7s_var(--ease-out-expo)_0.3s_both]">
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
          </div>
        </Parallax>

        <div className="motion-safe:animate-[reveal-up_0.7s_var(--ease-out-expo)_0.45s_both]">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <MagneticButton href="/contact">{tt.hero.cta}</MagneticButton>
            <ScrollHint label={tt.hero.scroll} />
          </div>
        </div>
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
