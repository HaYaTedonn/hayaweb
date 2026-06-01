"use client";

import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

const fallback = {
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: "案件のご相談、技術的な壁打ち、お見積もりのご依頼など、お気軽にお寄せください。内容を拝見した上で、平日2営業日以内に初動の返信をいたします。",
    replyWithin: "Reply within 2 biz days",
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
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end">
            Tell me what you&rsquo;re
            <br />
            trying to build.
          </p>
        </div>
      </Container>
    </section>
  );
}
