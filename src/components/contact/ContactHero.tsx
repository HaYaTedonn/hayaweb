"use client";

import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

const fallback = {
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: "ご相談、見積りのご依頼、ちょっとした技術の壁打ちまで。「こんなこと聞いていいのかな」という内容でも大丈夫です。拝見したうえで、平日2営業日以内に最初のお返事をします。",
    replyWithin: "Reply within 2 biz days",
    tellMe: "つくりたいもの、\n聞かせてください。",
  },
};

export function ContactHero() {
  const { t, mounted } = useLocale();
  const tt = mounted ? t : fallback;

  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{tt.contact.eyebrow}</p>
          <p className="eyebrow hidden md:block">{tt.contact.replyWithin}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {tt.contact.title}
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {tt.contact.sub}
          </p>
          <p className="md:col-span-4 md:col-start-9 whitespace-pre-line font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end">
            {tt.contact.tellMe}
          </p>
        </div>
      </Container>
    </section>
  );
}
