import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Colophon",
  description:
    "hayaweb.jp の作り方。使用した技術、設計判断、パフォーマンス、アクセシビリティ、そしてなぜそれを選んだか。",
};

type Tech = { name: string; why: string; version?: string };
type Group = { label: string; jp: string; items: Tech[] };

const stack: Group[] = [
  {
    label: "Framework",
    jp: "フレームワーク",
    items: [
      {
        name: "Next.js 16",
        version: "16.2.6",
        why: "App Router / RSC / Static Export / 動的・静的の切替を1つのコードベースで。Turbopack デフォルト化で開発体験も向上。",
      },
      {
        name: "React 19",
        version: "19.2.4",
        why: "Server Components, useActionState, Suspense をフル活用。",
      },
      {
        name: "TypeScript",
        version: "5.x",
        why: "strict mode で型安全を担保。意図しないバグの大半は型で潰す。",
      },
    ],
  },
  {
    label: "Styling",
    jp: "スタイリング",
    items: [
      {
        name: "Tailwind CSS v4",
        version: "4.x",
        why: "@theme でトークン宣言、CSS Variables で動的化。dark mode は @custom-variant。",
      },
      {
        name: "Design Tokens",
        why: "background / foreground / subtle / muted / faint / accent / inverse の7階調で全体を構築。",
      },
      {
        name: "Inter + Noto Sans JP + JetBrains Mono",
        why: "next/font/google でセルフホスト、CLS ゼロ。和欧混植も font-feature-settings: 'palt' で詰める。",
      },
    ],
  },
  {
    label: "Animation",
    jp: "アニメーション",
    items: [
      {
        name: "Motion (旧 Framer Motion)",
        version: "12.x",
        why: "Reveal / RevealLines / MobileMenu / CommandPalette など宣言的アニメに採用。`useReducedMotion` で OS 設定を尊重。",
      },
      {
        name: "GSAP",
        version: "3.x",
        why: "重い ScrollTrigger 系の orchestration を予定。現状は補欠。",
      },
      {
        name: "Lenis",
        version: "1.x",
        why: "慣性スクロール。ページ遷移時のスクロール位置リセットも実装。",
      },
      {
        name: "View Transitions API",
        why: "ルート遷移と ⌘K テーマ切替で document.startViewTransition を使用。CSS でクロスフェード演出。",
      },
    ],
  },
  {
    label: "WebGL",
    jp: "シェーダー",
    items: [
      {
        name: "OGL",
        version: "1.x",
        why: "Three.js より軽量。トップヒーローの抽象シェーダー（Simplex Noise + fBm）を 300 行で実装。テーマ変更に uniform で反応。",
      },
    ],
  },
  {
    label: "UX / Command",
    jp: "UX / コマンド",
    items: [
      {
        name: "cmdk",
        version: "1.x",
        why: "⌘K コマンドパレットの基盤。Linear / Vercel と同系統。aria 完備。",
      },
      {
        name: "next-view-transitions",
        version: "0.x",
        why: "Next.js App Router のクライアント遷移に View Transitions を統合。",
      },
    ],
  },
  {
    label: "SEO / Metadata",
    jp: "SEO / メタデータ",
    items: [
      {
        name: "next/og (ImageResponse)",
        why: "OG画像を 1200×630 で動的生成。Twitter Cards も同URL流用。",
      },
      {
        name: "MetadataRoute",
        why: "sitemap.xml / robots.txt / manifest.webmanifest を TypeScript で型安全に生成。",
      },
      {
        name: "JSON-LD",
        why: "schema.org/Person + WebSite を inline script で埋め込み。",
      },
    ],
  },
  {
    label: "Accessibility",
    jp: "アクセシビリティ",
    items: [
      {
        name: "SkipLink",
        why: "Tab フォーカスで「メインコンテンツへスキップ」。スクリーンリーダー対応。",
      },
      {
        name: "ARIA + Landmarks",
        why: "header / main / footer / nav / dialog をセマンティックに。aria-current / aria-expanded / aria-modal を活用。",
      },
      {
        name: "Reduced Motion",
        why: "prefers-reduced-motion を Motion / WebGL / Marquee / Fade-in 全てで尊重。",
      },
    ],
  },
  {
    label: "Tooling",
    jp: "ツーリング",
    items: [
      {
        name: "Biome",
        version: "2.x",
        why: "Linter + Formatter を1ツールで。ESLint + Prettier より高速。",
      },
      {
        name: "Turbopack",
        why: "dev / build ともに Next.js 16 でデフォルト。Webpack より起動が速い。",
      },
    ],
  },
  {
    label: "Deployment",
    jp: "ホスティング",
    items: [
      {
        name: "Vercel (将来本番)",
        why: "Next.js のネイティブ環境。Edge / RSC / ISR を活用予定。",
      },
      {
        name: "お名前.com 共用サーバー (暫定)",
        why: "STAGE=onamae で静的エクスポート + basePath。.htaccess で MIME / noindex 制御。",
      },
    ],
  },
];

const principles = [
  {
    no: "01",
    title: "Speed is design",
    desc: "First paint まで体感ゼロ秒に近づける。重い画像は WebP、フォントは display: swap、JS は最小限。",
  },
  {
    no: "02",
    title: "Motion with restraint",
    desc: "派手な演出ではなく、視線誘導のための最小限のアニメーション。reduced-motion でゼロに。",
  },
  {
    no: "03",
    title: "Typography first",
    desc: "情報設計はタイポグラフィで完結する。装飾は最小、規律は最大。",
  },
  {
    no: "04",
    title: "Keyboard-first",
    desc: "⌘K / Tab / Esc。マウスを離さずに全機能にアクセスできる。",
  },
  {
    no: "05",
    title: "Documented decisions",
    desc: "なぜこの実装を選んだかを書き残す。このページ自体がその実践。",
  },
];

export default function ColophonPage() {
  return (
    <>
      <Hero />
      <Stack />
      <Principles />
      <Cta />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Colophon ]</p>
          <p className="eyebrow hidden md:block">How this site was built</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          Colophon
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            hayaweb.jp
            は、一切のテンプレートやノーコードを使わず、ゼロから設計・実装しました。このページでは、使用した技術と、それを選んだ理由を、隠さず書きます。
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end">
            Every choice
            <br />
            is on the table.
          </p>
        </div>
      </Container>
    </section>
  );
}

function Stack() {
  return (
    <section className="pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <Reveal>
          <p className="eyebrow">[ Stack ]</p>
          <h2 className="mt-6 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            技術スタックと、その選定理由。
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24 md:space-y-32">
          {stack.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.04} y={20}>
              <div className="grid gap-10 border-t border-subtle pt-12 md:grid-cols-12 md:gap-16">
                <header className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    / {String(gi + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight leading-tight">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{group.jp}</p>
                </header>

                <ul className="md:col-span-9 space-y-8">
                  {group.items.map((item) => (
                    <li key={item.name} className="grid gap-3 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-5">
                        <p className="text-lg md:text-xl font-medium tracking-tight">{item.name}</p>
                        {item.version ? (
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                            v{item.version}
                          </p>
                        ) : null}
                      </div>
                      <p className="md:col-span-7 text-base leading-relaxed text-foreground/85">
                        {item.why}
                      </p>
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

function Principles() {
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <p className="eyebrow">[ Principles ]</p>
          <h2 className="mt-6 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            設計の指針。
          </h2>
        </Reveal>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.no} delay={i * 0.06} className="bg-background p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                / {p.no}
              </p>
              <h3 className="mt-6 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">{p.desc}</p>
            </Reveal>
          ))}
        </ol>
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
            <span className="inline-block">このサイトの作り方が、</span>
            <span className="inline-block">そのまま僕の仕事です。</span>
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/contact">案件のご相談はこちら</Button>
            <Button href="/about" variant="minimal">
              Aboutを読む
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
