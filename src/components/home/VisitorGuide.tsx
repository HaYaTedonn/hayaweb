"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

const fallback = {
  visitor: {
    eyebrow: "[ → / Start here ]",
    title: "初めての方は、ここから。",
    segments: [
      {
        no: "01",
        tag: "FOR CLIENTS",
        title: "仕事を依頼したい方",
        desc: "提供サービス、料金レンジ、契約形態の使い分けをまとめています。まずは相談だけでも歓迎です。",
        cta1: { label: "Services を見る", href: "/services" },
        cta2: { label: "ご相談", href: "/contact" },
      },
      {
        no: "02",
        tag: "FOR DECISION MAKERS",
        title: "私のことを知りたい方",
        desc: "経歴、価値観、実際に手がけた案件のケーススタディ。判断材料はここに集めています。",
        cta1: { label: "About を読む", href: "/about" },
        cta2: { label: "Works", href: "/works" },
      },
      {
        no: "03",
        tag: "FOR ENGINEERS",
        title: "技術に興味がある方",
        desc: "技術記事、シェーダー実験、このサイトの作り方など、エンジニア向けのコンテンツがあります。",
        cta1: { label: "Journal", href: "/journal" },
        cta2: { label: "Playground", href: "/playground" },
      },
    ],
  },
};

export function VisitorGuide() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;
  const segments = tt.visitor.segments;

  return (
    <section className="border-y border-subtle bg-subtle/30 py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">{tt.visitor.eyebrow}</p>
              <h2 className="mt-6 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
                <Phrases text={tt.visitor.title} />
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:max-w-xs md:text-right">
              Pick a path —<br />
              we'll guide you from there.
            </p>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-20 md:grid-cols-3">
          {segments.map((s, i) => (
            <Reveal
              as="li"
              key={s.no}
              delay={i * 0.1}
              y={28}
              className="flex flex-col bg-background p-8 md:p-10"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                  / {s.no}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {s.tag}
                </p>
              </div>
              <h3 className="mt-8 text-2xl md:text-[26px] font-medium tracking-tight leading-snug">
                {s.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{s.desc}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-subtle pt-6">
                <Link
                  href={s.cta1.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[12px] font-medium text-inverse transition-opacity hover:opacity-90"
                >
                  <span>{s.cta1.label}</span>
                  <span aria-hidden="true" className="arrow-nudge">
                    →
                  </span>
                </Link>
                <Link
                  href={s.cta2.href}
                  className="group inline-flex items-center gap-2 text-[12px] font-medium text-muted transition-colors hover:text-foreground"
                >
                  <span>{s.cta2.label}</span>
                  <span aria-hidden="true" className="arrow-nudge">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
