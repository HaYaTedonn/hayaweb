"use client";

import { ParticleField } from "@/components/lab/ParticleField";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

const points = {
  ja: [
    { title: "Three.js + R3F", desc: "React Three Fiber で宣言的に書いている。Drei に依存せず素のシェーダーで構成。点群描画なので Mesh ではなく Points。" },
    { title: "頂点シェーダーで軌道", desc: "各粒子に aSeed / aOffset / aSize 属性を持たせ、頂点シェーダー側で時間進行に応じた軌道を計算。CPU は座標更新しない。" },
    { title: "マウス位置の3D投影", desc: "useThree() で viewport サイズを取り、正規化マウス座標を 3D 空間に lerp で追従。シェーダー uniform に流す。" },
    { title: "深度フェード", desc: "カメラからの距離 (vDepth) でアルファをフェード。奥行きが視覚化される。" },
    { title: "テーマ対応", desc: "MutationObserver で data-theme を監視。uDark uniform を 0→1 で滑らかに補間し、ライト/ダーク対応。" },
  ],
  en: [
    { title: "Three.js + R3F", desc: "Built declaratively with React Three Fiber. No Drei dependency — raw shaders. Points geometry, not meshes." },
    { title: "Orbits in the vertex shader", desc: "Each particle carries aSeed / aOffset / aSize attributes. The vertex shader computes orbits per frame. CPU never updates positions." },
    { title: "Mouse projected into 3D", desc: "useThree() reads viewport size; normalized mouse coords lerp into 3D space and feed a uniform." },
    { title: "Depth fade", desc: "Alpha fades by camera distance (vDepth). Adds depth perception." },
    { title: "Theme-aware", desc: "MutationObserver watches data-theme. The uDark uniform interpolates 0→1 smoothly for light/dark." },
  ],
} as const;

export function LabParticlesBody() {
  const { t, locale } = useLocale();
  const items = points[locale];
  return (
    <>
      <section className="pt-32 md:pt-40">
        <Container>
          <div className="flex items-start justify-between">
            <p className="eyebrow">{t.lab.eyebrow}</p>
            <p className="eyebrow hidden md:block">{t.lab.sideNote}</p>
          </div>
          <h1 className="mt-8 text-display text-[clamp(2.5rem,7.5vw,6rem)] font-medium">
            {t.lab.title}
          </h1>
          <p className="mt-12 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {t.lab.sub}
          </p>
        </Container>
      </section>

      <section className="pt-16 pb-24 md:pt-20 md:pb-32">
        <Container>
          <ParticleField />
        </Container>
      </section>

      <section className="border-t border-subtle py-32 md:py-44">
        <Container>
          <Reveal>
            <div className="grid gap-2 md:grid-cols-12">
              <p className="eyebrow md:col-span-3">[ Behind the scene ]</p>
              <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                {locale === "en"
                  ? "Stack and implementation notes."
                  : "スタックと実装ポイント。"}
              </h2>
            </div>
          </Reveal>

          <ol className="mt-20 border-t border-subtle md:mt-24">
            {items.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 0.05}
                y={16}
                className="grid gap-4 border-b border-subtle py-8 md:grid-cols-12 md:gap-10 md:py-10"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint tabular-nums">
                    / {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg md:text-xl font-medium tracking-tight">
                    {p.title}
                  </span>
                </div>
                <p className="md:col-span-9 text-base md:text-[17px] leading-[1.9] text-foreground/85">
                  {p.desc}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-subtle pt-32 pb-32 md:pt-40 md:pb-48">
        <Container>
          <Reveal>
            <p className="eyebrow">[ → / Next ]</p>
            <p className="mt-10 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] whitespace-pre-line">
              {locale === "en"
                ? "Want to tinker with shaders?\nHead to Playground."
                : "シェーダー直接いじりたい方は、\nPlayground へ。"}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
              <Button href="/playground">
                {locale === "en" ? "Open Playground" : "Playground を開く"}
              </Button>
              <Button href="/journal/webgl-hero-shader" variant="minimal">
                {locale === "en" ? "Read article (JP)" : "記事を読む"}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
