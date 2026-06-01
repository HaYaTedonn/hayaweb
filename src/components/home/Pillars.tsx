"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

const fallback = {
  pillars: {
    eyebrow: "[ 03 / Pillars ]",
    title: "要件定義から、運用まで。",
    sub: "End-to-end engineering across game, web, and embedded.",
    items: [
      {
        no: "01",
        title: "PM + Dev",
        jp: "一人で握る。最短で動かす。",
        desc: "要件定義からリリース、運用まで。PMもエンジニアも、一人でやり切ります。",
      },
      {
        no: "02",
        title: "Full-stack",
        jp: "フロント〜バック。設計から運用まで。",
        desc: "PHP / Laravel / React / Next.js / MySQL / Swift。技術領域を横断します。",
      },
      {
        no: "03",
        title: "Domain-agnostic",
        jp: "業種を選ばない。ゲーム / Web / 組込。",
        desc: "建設、医療、業務改善。ドメインを越えて、最速で価値を返します。",
      },
    ],
  },
};

export function Pillars() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;

  return (
    <section className="bg-background py-28 md:py-44">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">[ 03 / Pillars ]</p>
              <h2 className="mt-6 max-w-3xl text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
                <Phrases text={tt.pillars.title} />
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:max-w-xs md:text-right">
              {tt.pillars.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-28 md:grid-cols-3">
          {tt.pillars.items.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.12} y={32}>
              <article className="group relative h-full bg-background p-10 md:p-12 transition-colors duration-500 hover:bg-foreground hover:text-inverse">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint group-hover:text-inverse/60">
                  [ {p.no} ]
                </p>
                <h3 className="mt-8 text-2xl md:text-3xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-muted group-hover:text-inverse/70">{p.jp}</p>
                <p className="mt-10 text-sm leading-relaxed text-foreground/80 group-hover:text-inverse/85">
                  {p.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
