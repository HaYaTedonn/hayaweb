"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

const events = {
  ja: [
    {
      year: "2026",
      label: "Present",
      title: "hayaweb として公式始動",
      desc: "屋号 hayaweb で個人事業の発信を正式化。Webサイトを公開し、業務委託・請負を中心に活動。生成AIを開発工程に標準搭載。",
    },
    {
      year: "2024",
      label: "",
      title: "本業と並行して、個人事業を開始",
      desc: "会社員としての本業を続けながら、看護系プロジェクト・自社開発のWeb/ネイティブアプリ・大手医療系プラットフォームの開発に並行で参画。ChatGPT / Claude Code などのAI活用を本格化。",
    },
    {
      year: "2023",
      label: "",
      title: "現場用iPadアプリ FAR-Pad を開発",
      desc: "Swift / SwiftUI / PDFKit で、大規模修繕工事向けのPDF図面マーク配置・範囲集計・オフライン対応・複数端末同期アプリを設計・実装。",
    },
    {
      year: "2022",
      label: "",
      title: "建設業向け業務統合システムを PM / フルスタックで担当",
      desc: "勤怠管理・請求書管理・業者ポータル・ペーパーレス化を、要件定義から運用設計まで一人で完結。",
    },
    {
      year: "2021",
      label: "",
      title: "Webへ軸足を移す",
      desc: "PHP / Laravel / React / Next.js を用いた受託・自社開発を本格化。VBA / Access による業務改善ツール開発も並行。",
    },
    {
      year: "2020",
      label: "",
      title: "エンジニアとしてキャリアスタート",
      desc: "ゲーム系 / 組込系の現場から開発者人生を始める。",
    },
  ],
  en: [
    {
      year: "2026",
      label: "Present",
      title: "hayaweb officially launched",
      desc: "Formalized solo practice under the hayaweb brand. Site goes live; focus on engagement and project contracts. Generative AI built into the standard build process.",
    },
    {
      year: "2024",
      label: "",
      title: "Solo practice in parallel with day job",
      desc: "Continuing day-job work while taking on nursing-care product work, in-house web/native apps, and a major medical platform — all in parallel. ChatGPT / Claude Code adopted as everyday tooling.",
    },
    {
      year: "2023",
      label: "",
      title: "FAR-Pad — field iPad app",
      desc: "Designed and built a Swift / SwiftUI / PDFKit app for large-scale renovation work: PDF drawing marks, area aggregation, offline support, multi-device sync.",
    },
    {
      year: "2022",
      label: "",
      title: "Construction operations system as PM / Full-stack",
      desc: "Timesheets, invoicing, vendor portal, paperless workflow — discovery to operations, delivered solo.",
    },
    {
      year: "2021",
      label: "",
      title: "Pivot to web",
      desc: "Began serious work with PHP / Laravel / React / Next.js across client and in-house projects. VBA / Access process-improvement tools developed in parallel.",
    },
    {
      year: "2020",
      label: "",
      title: "Started as engineer",
      desc: "Career began in game and embedded development.",
    },
  ],
} as const;

export function Timeline() {
  const { t, locale } = useLocale();
  const items = events[locale];

  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{t.about.timelineEyebrow}</p>
            <h2 className="md:col-span-9 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              <Phrases text={t.about.timelineTitle} />
            </h2>
          </div>
        </Reveal>

        <ol className="mt-20 border-t border-subtle md:mt-28">
          {items.map((ev, i) => (
            <Reveal
              key={ev.year + ev.title}
              as="li"
              delay={i * 0.06}
              y={20}
              className="group grid gap-4 border-b border-subtle py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <div className="md:col-span-3 lg:col-span-2 flex items-baseline gap-4">
                <span className="font-mono text-2xl md:text-3xl font-medium tracking-tight tabular-nums">
                  {ev.year}
                </span>
                {ev.label ? (
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                    {ev.label}
                  </span>
                ) : null}
              </div>
              <h3 className="md:col-span-4 lg:col-span-4 text-lg md:text-xl font-medium tracking-tight leading-snug">
                {ev.title}
              </h3>
              <p className="md:col-span-5 lg:col-span-6 text-sm md:text-base leading-relaxed text-muted">
                {ev.desc}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
