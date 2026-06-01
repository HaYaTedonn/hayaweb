"use client";

import { Reveal } from "@/components/animations/Reveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

const fallback = {
  manifesto: {
    eyebrow: "[ 04 / Manifesto ]",
    text: "「相談すれば、要件整理から実装・運用改善まで任せられる」",
    sub: " ── そう思っていただける開発パートナーを、目指しています。",
    aboutCta: "About を読む",
    worksCta: "Worksを見る",
  },
};

export function Manifesto() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;

  return (
    <section className="bg-background pb-32 md:pb-48">
      <Container>
        <div className="hairline pt-20 md:pt-28">
          <Reveal>
            <p className="eyebrow">{tt.manifesto.eyebrow}</p>
          </Reveal>
          <ScrollReveal
            text={tt.manifesto.text + tt.manifesto.sub}
            splitBy="char"
            className="mt-10 max-w-4xl text-balance text-2xl md:text-4xl lg:text-[2.75rem] font-medium tracking-tight leading-[1.25]"
          />

          <Reveal delay={0.15}>
            <div className="mt-16 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
              <Button href="/about" variant="ghost">
                {tt.manifesto.aboutCta}
              </Button>
              <Button href="/works" variant="minimal">
                {tt.manifesto.worksCta}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
