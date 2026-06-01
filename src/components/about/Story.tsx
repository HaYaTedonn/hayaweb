"use client";

import { Container } from "@/components/ui/Container";
import { Phrases } from "@/components/ui/Phrases";
import { useLocale } from "@/lib/i18n";

const chapters = [
  {
    no: "01",
    id: "origin",
    title: "なぜ、一人で立ち上げ切るのか",
    en: "Why I ship solo, end-to-end.",
    body: [
      { type: "quote" as const, text: "「これは、自分が最後まで責任を持って形にする仕事だ」" },
      {
        type: "p" as const,
        text: "そう強く感じたのは、ある業務改善ツールの開発に関わっていたときでした。",
      },
      {
        type: "p" as const,
        text: "日次・週次・月次の集計、ファイル容量の監視、取引件数の算出、リリース用マクロの作成。当時その現場では、こうした業務の多くが手作業や属人的な運用に頼っていました。",
      },
      {
        type: "p" as const,
        text: "最初は「言われたものを作る」感覚もあったと思います。けれど業務フローを丁寧に見ていくと、ツールを作るだけでは何ひとつ解決しないことが、だんだんと見えてきました。",
      },
      {
        type: "list" as const,
        items: [
          "誰が使うのか。",
          "どの作業が面倒なのか。",
          "ミスが起きやすい箇所はどこか。",
          "自分がいなくなった後も、現場で使われ続けるものになっているか。",
        ],
      },
      {
        type: "p" as const,
        text: "そこまで考え抜いて、VBA と Access で業務ツールを組み、運用手順書まで整えた瞬間に、ようやく腑に落ちました。これは、自分が最後まで責任を持って形にする仕事だと。",
      },
      {
        type: "p" as const,
        text: "以来、コードを書くこと自体は目的にしないようにしています。課題を整理し、設計し、実装し、テストし、運用に乗せる。現場で使われ続ける仕組みに落とし込む。",
      },
      { type: "p" as const, text: "「一人で立ち上げ切る」という言葉の原点は、ここにあります。" },
    ],
  },
  {
    no: "02",
    id: "stance",
    title: "場所ではなく、成果に責任を持つ",
    en: "Responsibility lives in outcomes, not in attendance.",
    body: [
      {
        type: "p" as const,
        text: "SES常駐や出社必須の働き方そのものを、否定するつもりはありません。",
      },
      {
        type: "p" as const,
        text: "ただ、現場によっては、成果物や技術的な貢献よりも、「常駐していること」「決められた場所にいること」「商流上の都合に合わせること」が優先される場面があります。",
      },
      {
        type: "p" as const,
        text: "開発者として課題解決に集中したいのに、面談や調整、現場都合の制約が積み重なり、実際に手を動かして価値を出す時間が削られていく。そんな働き方への違和感は、年を追うごとに大きくなっていきました。",
      },
      {
        type: "p" as const,
        text: "Webアプリケーション、ネイティブアプリ、建設業向けの請求書管理・勤怠管理・業者ポータル、ペーパーレス化や業務効率化。これまで関わってきた仕事を振り返ると、共通していたのは、要件整理から運用まで一気通貫で見届けられたときに、もっとも良い成果が出ているという事実でした。",
      },
      {
        type: "list" as const,
        items: ["直接、課題を聞く。", "必要なものを、設計する。", "使える形まで、作り切る。"],
      },
      {
        type: "p" as const,
        text: "場所に縛られるのではなく、成果に責任を持つ。それが、自分の力をいちばん引き出せる働き方だと、今は確信しています。",
      },
    ],
  },
  {
    no: "03",
    id: "future",
    title: "これからの、hayaweb",
    en: "What I want hayaweb to become.",
    body: [
      {
        type: "p" as const,
        text: "5年後の hayaweb は、単なるポートフォリオサイトではなく、私自身の仕事・実績・考え方が伝わる「個人事業の入口」でありたいと思っています。",
      },
      {
        type: "p" as const,
        text: "PHP、Laravel、JavaScript、React、Next.js、MySQL、Swift、VBA。これまで扱ってきた技術を活かし、Webサービス、業務システム、iPadアプリ、業務改善ツールを、自分の実績として丁寧に整理していくつもりです。",
      },
      {
        type: "p" as const,
        text: "現在は、PHP / Laravel / React / Inertia.js / MySQL を用いた看護系プロジェクトや、自社開発の Webアプリ・ネイティブアプリ・業務システム開発に関わっています。並行して、Swift / SwiftUI / PDFKit を用いた現場用iPadアプリ (FAR-Pad)、VBA を用いたExcel業務改善、ChatGPT / Claude Code といった生成AIの開発工程への組み込みも進めています。",
      },
      {
        type: "p" as const,
        text: "このサイトでは、「この技術が使えます」と並べるよりも、「どんな課題を、どう整理して、どう解決したのか」が伝わる場所にしたい。技術はあくまで手段で、本当に語るべきは、その奥にある思考のプロセスだと考えているからです。",
      },
      {
        type: "p" as const,
        text: "将来的には、すべてを一人で抱え込むのではなく、自分が中心となって設計と方針決定を担い、必要に応じて信頼できる人と小さなチームを組める状態を目指しています。大きな組織にすること自体を目的にはしません。けれど、フットワーク軽く、直接相談でき、実装まで責任を持てる開発パートナーであり続けるために、いずれは然るべき体制を整えていきたいと考えています。",
      },
      {
        type: "p" as const,
        text: "建設業や中小企業の業務改善、Webシステム / iPadアプリ / Excel自動化 / AI活用支援。現場で本当に使われる仕組みづくりを、これからも増やしていきます。",
      },
      {
        type: "quote" as const,
        text: "「紙・Excel・PDFの業務を、使いやすいシステムへ変えられる」── そう思っていただける存在に育てていくことが、5年後の目標です。",
      },
    ],
  },
] as const;

export function Story() {
  const { t, locale } = useLocale();

  return (
    <section className="py-32 md:py-44">
      <Container>
        <div className="grid gap-2 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">{t.about.storyEyebrow}</p>
          <h2 className="md:col-span-9 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            <Phrases text={t.about.storyTitle} />
          </h2>
        </div>

        {locale === "en" ? (
          <div className="mt-20 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                Language note
              </p>
            </div>
            <div className="md:col-span-8 lg:col-span-8 lg:col-start-6 max-w-2xl space-y-6 text-base md:text-[17px] leading-[1.95] text-foreground/85">
              <p className="rounded-md border border-amber-500/30 bg-amber-50/40 dark:bg-amber-900/15 px-5 py-4 font-mono text-[12px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                ⚠ {t.about.storyJaOnly}
              </p>
              <p>
                The three-chapter narrative on origin, working stance, and the future of hayaweb is
                published only in Japanese. Translation would be reductive — the chapters use
                specific Japanese workplace concepts that resonate in that context.
              </p>
              <p>
                The short version: I learned the value of end-to-end ownership while building VBA /
                Access tools for a workplace where business processes were tangled. I'd rather be
                measured on outcomes than presence. And I'd like hayaweb to become a small, capable
                practice — eventually with a trusted team around it.
              </p>
              <p>
                If you'd like the full story, the Japanese version is available — or ask me
                directly.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-24 space-y-32 md:space-y-44">
            {chapters.map((ch) => (
              <article key={ch.no} id={ch.id} className="grid gap-10 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-4 lg:col-span-3 md:sticky md:top-32 md:self-start">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    Chapter {ch.no}
                  </p>
                  <h3 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight leading-[1.2]">
                    {ch.title}
                  </h3>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {ch.en}
                  </p>
                </header>

                <div className="md:col-span-8 lg:col-span-8 lg:col-start-6 space-y-6 text-base md:text-[17px] leading-[1.95] text-foreground/90">
                  {ch.body.map((block, i) => {
                    if (block.type === "quote") {
                      return (
                        <blockquote
                          key={`${ch.id}-${i}`}
                          className="editorial-pullquote not-italic"
                        >
                          {block.text}
                        </blockquote>
                      );
                    }
                    if (block.type === "list") {
                      return (
                        <ul key={`${ch.id}-${i}`} className="space-y-1.5 text-foreground/90">
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    // Apply drop cap to the first paragraph of each chapter
                    const isFirstParagraph =
                      i === 0 || ch.body.slice(0, i).every((b) => b.type !== "p");
                    return (
                      <p
                        key={`${ch.id}-${i}`}
                        className={isFirstParagraph ? "editorial-dropcap" : undefined}
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
