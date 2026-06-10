"use client";

import { Reveal } from "@/components/animations/Reveal";
import { ShaderEditor } from "@/components/playground/ShaderEditor";
import { ShaderPlayground } from "@/components/playground/ShaderPlayground";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function PlaygroundBody() {
  return (
    <>
      <Hero />
      <Playground />
      <Explanation />
      <Editor />
      <Cta />
    </>
  );
}

function Hero() {
  const { t } = useLocale();
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{t.playground.eyebrow}</p>
          <p className="eyebrow hidden md:block">{t.playground.sideNote}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {t.playground.title}
        </h1>
        <p className="mt-12 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
          {t.playground.sub}
        </p>
      </Container>
    </section>
  );
}

function Playground() {
  return (
    <section className="pt-16 pb-24 md:pt-20 md:pb-28">
      <Container>
        <ShaderPlayground />
      </Container>
    </section>
  );
}

const params = {
  ja: [
    {
      name: "Octaves",
      desc: "fBm の重ね回数。多いほど細かい揺らぎが乗る。重ねすぎるとモバイル GPU が苦しくなる。",
    },
    { name: "Frequency", desc: "ベースとなる周波数。低いと大きなうねり、高いと細かい模様。" },
    { name: "Speed", desc: "時間進行の倍率。0 にすると完全停止（reduced-motion 相当）。" },
    { name: "Hue", desc: "HSL 色相環の位置 (0〜1)。0 が赤、0.33 が緑、0.66 が青あたり。" },
    { name: "Contrast", desc: "ノイズ値を 0.5 を中心にスケール。明暗の差を強める。" },
  ],
  en: [
    {
      name: "Octaves",
      desc: "Number of fBm layers. More layers add finer detail. Too many starves the mobile GPU.",
    },
    { name: "Frequency", desc: "Base frequency. Lower = big swells. Higher = fine patterns." },
    { name: "Speed", desc: "Time multiplier. 0 freezes the field (matches reduced-motion)." },
    { name: "Hue", desc: "HSL hue (0–1). 0 = red, 0.33 = green, 0.66 = blue." },
    { name: "Contrast", desc: "Scales noise values around 0.5. Pushes light/dark separation." },
  ],
} as const;

function Explanation() {
  const { locale } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">[ Parameters ]</p>
            <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              {locale === "en"
                ? "Five shader uniforms in your hands."
                : "いじっているのは、シェーダーの uniform 5 つ。"}
            </h2>
          </div>
        </Reveal>

        <ol className="mt-20 border-t border-subtle md:mt-24">
          {params[locale].map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              delay={i * 0.05}
              y={16}
              className="grid gap-4 border-b border-subtle py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint tabular-nums">
                  / {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg md:text-xl font-medium tracking-tight">{p.name}</span>
              </div>
              <p className="md:col-span-9 text-base md:text-[17px] leading-[1.9] text-foreground/85">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Editor() {
  const { locale } = useLocale();
  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <Reveal>
          <div className="grid gap-2 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">[ Live editor ]</p>
            <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05] whitespace-pre-line">
              {locale === "en"
                ? "Edit the fragment shader,\nlive."
                : "フラグメントシェーダー、\n書き換えて遊べます。"}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/85">
            {locale === "en"
              ? "Live WebGL editor for GLSL. Auto-recompiles 300ms after the last keystroke. Compile errors are shown inline. Comes with Rings / Plasma / Voronoi presets."
              : "GLSL を直接編集できる WebGL ライブエディタ。タイピングを止めた300ms後に自動再コンパイル。コンパイルエラーは下にインライン表示します。Rings / Plasma / Voronoi の3プリセット付き。"}
          </p>
        </Reveal>

        <div className="mt-16">
          <ShaderEditor />
        </div>
      </Container>
    </section>
  );
}

function Cta() {
  const { locale } = useLocale();
  return (
    <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
      <Container>
        <Reveal>
          <p className="eyebrow">[ → / Next ]</p>
          <p className="mt-10 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            {locale === "en"
              ? "The implementation is also written up."
              : "実装の中身は、記事にも書いています。"}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Button href="/journal/webgl-hero-shader">
              {locale === "en" ? "Read the article (JP)" : "記事を読む"}
            </Button>
            <Button href="/contact" variant="minimal">
              {locale === "en" ? "Start a conversation" : "まずは気軽にご相談"}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
