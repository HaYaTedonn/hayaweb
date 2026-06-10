import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Now",
  description: "いま何をしているか。受けている案件、興味の方向、今期の目標。最終更新 2026-05-29。",
};

const lastUpdated = "2026-05-29";

const sections = [
  {
    no: "01",
    label: "Working on",
    jp: "いま動かしているもの",
    items: [
      "看護系プロダクトのフロントエンド改修 (PHP/Laravel + React + Inertia.js)",
      "自社の業務改善ツールの内製化・運用設計",
      "hayaweb.jp の本ドメイン移行と Stage 2 (Resend連携) 準備",
    ],
  },
  {
    no: "02",
    label: "Reading & learning",
    jp: "学んでいるもの",
    items: [
      "React Server Components の実戦的なキャッシュ戦略",
      "Cache Components の本格採用判断 (Next.js 16+)",
      "View Transitions API の cross-document 対応事例",
      "いろいろな業種の業務フローの言語化 (案件の知見集約)",
    ],
  },
  {
    no: "03",
    label: "Thinking about",
    jp: "考えていること",
    items: [
      "個人事業の延長としての小規模法人化のタイミング設計",
      "受託と自社プロダクトの稼働比率の最適点",
      "お客さまと長くご一緒する、関わり方の作り方",
    ],
  },
  {
    no: "04",
    label: "Not doing",
    jp: "やめていること",
    items: [
      "SES常駐の追加受注",
      "夜間オンコール待機が前提の契約",
      "やり取りが Slack のスレッドだけで完結しない案件",
    ],
  },
] as const;

export default function NowPage() {
  return (
    <>
      <Hero />
      <Sections />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Now ]</p>
          <p className="eyebrow hidden md:block">Updated {lastUpdated.replaceAll("-", ".")}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">Now</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            このページは「今、何をしているか」だけを書きます。ポートフォリオの「過去」でも、ロードマップの「未来」でもなく、正味の現在地。{" "}
            <a
              href="https://nownownow.com/about"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
            >
              now page
            </a>{" "}
            の文化に倣っています。
          </p>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <AvailabilityBadge variant="inline" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Sections() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <div className="space-y-20 md:space-y-28">
          {sections.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.05}>
              <div className="grid gap-8 border-t border-subtle pt-12 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {s.no}
                  </p>
                  <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight">
                    {s.label}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{s.jp}</p>
                </header>
                <ul className="md:col-span-8 space-y-4 text-base md:text-lg leading-snug text-foreground/90">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-3 inline-block h-px w-5 shrink-0 bg-foreground/50"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Cta() {
  return (
    <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
      <Container>
        <Reveal>
          <p className="eyebrow">[ → / Next ]</p>
          <p className="mt-10 max-w-4xl text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            <span className="inline-block">タイミングが合うご相談は、</span>
            <span className="inline-block">いつでも歓迎です。</span>
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">まずは気軽にご相談</Button>
            <Button href="/uses" variant="minimal">
              Usesも見る
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
