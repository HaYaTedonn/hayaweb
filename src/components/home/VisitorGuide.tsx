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
    sideNote: "目的に近いところから、\nどうぞ。",
    segments: [
      {
        no: "01",
        tag: "依頼を考えている方",
        title: "何か頼みたい方",
        desc: "業種も規模も問いません。Excelのちょっとした自動化から、Webサイト、業務アプリまで。小さな相談ほど歓迎です。",
        cta1: { label: "Services を見る", href: "/services" },
        cta2: { label: "ご相談", href: "/contact" },
      },
      {
        no: "02",
        tag: "人柄を知りたい方",
        title: "私のことを知りたい方",
        desc: "どんな人間が、どんな考えで仕事をしているのか。経歴や手がけてきた仕事の一例を、ここにまとめています。",
        cta1: { label: "About を読む", href: "/about" },
        cta2: { label: "Works", href: "/works" },
      },
      {
        no: "03",
        tag: "技術が気になる方",
        title: "技術に興味がある方",
        desc: "技術記事、シェーダーの実験、このサイトの作り方など、つくる側の話を置いています。",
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
            <p className="whitespace-pre-line font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:max-w-xs md:text-right">
              {tt.visitor.sideNote}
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
              className="glass-sheen relative flex flex-col bg-background p-8 transition-colors duration-500 ease-[var(--ease-out-expo)] hover:bg-subtle/40 md:p-10"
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
