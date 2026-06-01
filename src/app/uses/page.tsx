import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "開発に使っているハードウェア、エディタ、ツール、サービス。透明性のための公開ページ。",
};

type Tool = { name: string; note?: string };
type Group = { label: string; jp: string; items: Tool[] };

const groups: Group[] = [
  {
    label: "Hardware",
    jp: "ハードウェア",
    items: [
      { name: 'MacBook Pro 16" (M3 Max)', note: "メイン開発機" },
      { name: 'Studio Display 27"', note: "外部モニター。色再現重視" },
      { name: "HHKB Professional HYBRID Type-S", note: "メインキーボード" },
      { name: "MX Master 3S", note: "外付けマウス" },
      { name: 'iPad Pro 12.9"', note: "ネイティブアプリ検証 / レビュー" },
    ],
  },
  {
    label: "Editor / IDE",
    jp: "エディタ",
    items: [
      { name: "Cursor", note: "メインエディタ。VS Code 拡張資産そのまま" },
      { name: "Xcode", note: "Swift / iOS / iPadOS 開発" },
      { name: "TablePlus", note: "DB クライアント" },
    ],
  },
  {
    label: "Terminal & Shell",
    jp: "ターミナル",
    items: [
      { name: "Ghostty", note: "GPU 駆動の高速ターミナル" },
      { name: "zsh + Starship", note: "プロンプト" },
      { name: "mise", note: "言語バージョン管理 (Node/Ruby/Python)" },
    ],
  },
  {
    label: "Design / Spec",
    jp: "デザイン / 仕様策定",
    items: [
      { name: "Figma", note: "UI 設計・モック" },
      { name: "Excalidraw", note: "アーキ図・フローのラフ" },
      { name: "tldraw", note: "ホワイトボード議論用" },
    ],
  },
  {
    label: "Project / Comms",
    jp: "プロジェクト管理 / コミュニケーション",
    items: [
      { name: "Linear", note: "タスク管理。個人事業でも使用" },
      { name: "Notion", note: "ナレッジ / 議事録 / 提案書" },
      { name: "Slack / Discord", note: "クライアント別に使い分け" },
      { name: "Cron / Notion Calendar", note: "予定" },
    ],
  },
  {
    label: "DevOps / Infra",
    jp: "DevOps / インフラ",
    items: [
      { name: "GitHub + Actions", note: "ソース管理 / CI/CD" },
      { name: "Vercel", note: "Next.js 系のホスティング" },
      { name: "Cloudflare", note: "DNS / CDN / R2" },
      { name: "AWS (EC2, RDS, S3)", note: "業務システム系" },
    ],
  },
  {
    label: "Languages & Frameworks",
    jp: "言語 / フレームワーク (日常使用)",
    items: [
      { name: "TypeScript / JavaScript", note: "メイン" },
      { name: "PHP / Laravel", note: "受託案件で多用" },
      { name: "React / Next.js / Inertia.js", note: "フロントエンド" },
      { name: "Swift / SwiftUI", note: "iPad アプリ" },
      { name: "MySQL / PostgreSQL", note: "RDB" },
    ],
  },
  {
    label: "Browser",
    jp: "ブラウザ",
    items: [
      { name: "Chrome (Canary含む)", note: "メイン検証" },
      { name: "Arc", note: "セカンダリ" },
      { name: "Safari Technology Preview", note: "iOS / Safari 検証" },
    ],
  },
] as const;

export default function UsesPage() {
  return (
    <>
      <Hero />
      <Groups />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Uses ]</p>
          <p className="eyebrow hidden md:block">What I work with</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">Uses</h1>
        <p className="mt-12 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
          開発に使っているハードウェア、エディタ、ツール、サービスを列挙しました。道具の選択にはその人の癖が出るので、開発文化を知る材料として公開しています。
        </p>
      </Container>
    </section>
  );
}

function Groups() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <div className="space-y-16 md:space-y-24">
          {groups.map((g, gi) => (
            <Reveal key={g.label} delay={gi * 0.04} y={20}>
              <div className="grid gap-8 border-t border-subtle pt-10 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {String(gi + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                    {g.label}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{g.jp}</p>
                </header>
                <ul className="md:col-span-9 space-y-5">
                  {g.items.map((item) => (
                    <li key={item.name} className="grid gap-2 md:grid-cols-12 md:gap-8">
                      <p className="md:col-span-5 text-base font-medium tracking-tight">
                        {item.name}
                      </p>
                      {item.note ? (
                        <p className="md:col-span-7 text-sm leading-relaxed text-muted">
                          {item.note}
                        </p>
                      ) : null}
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
          <p className="mt-10 max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
            <span className="inline-block">道具の話は、好きですか。</span>
            <span className="inline-block">セットアップ相談も承ります。</span>
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">話を聞いてみる</Button>
            <Button href="/now" variant="minimal">
              Nowを読む
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
