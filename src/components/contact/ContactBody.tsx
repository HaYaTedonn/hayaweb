"use client";

import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/lib/i18n";

export function ContactBody() {
  return (
    <>
      <ContactHero />
      <ContactSections />
    </>
  );
}

function ContactHero() {
  const { t } = useLocale();
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <p className="eyebrow hidden md:block">{t.contact.replyWithin}</p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          {t.contact.title}
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            {t.contact.sub}
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end whitespace-pre-line">
            {t.contact.tellMe}
          </p>
        </div>
      </Container>
    </section>
  );
}

function ContactSections() {
  const { t } = useLocale();
  return (
    <section className="pt-20 pb-32 md:pt-28 md:pb-44">
      <Container>
        <div className="grid gap-16 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-7 lg:col-span-8">
            <div className="border-t border-subtle pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {t.contact.inquiryFormLabel}
              </p>
              <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight">
                {t.contact.inquiryFormTitle}
              </h2>
            </div>

            <div className="mt-12">
              <ContactForm />
            </div>
          </div>

          <aside className="md:col-span-5 lg:col-span-4 space-y-10">
            <div className="border-t border-subtle pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {t.contact.directLabel}
              </p>
              <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight">
                {t.contact.directTitle}
              </h2>
            </div>

            <ul className="space-y-px overflow-hidden rounded-sm bg-subtle">
              <li>
                <a
                  href="mailto:h.suzuki.works77@gmail.com"
                  className="group block bg-background p-7 transition-colors hover:bg-foreground hover:text-inverse"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint group-hover:text-inverse/60">
                    Email
                  </p>
                  <p className="mt-3 text-base font-medium tracking-tight">
                    h.suzuki.works77@gmail.com
                  </p>
                  <p className="mt-2 text-xs text-muted group-hover:text-inverse/70">
                    {t.contact.emailNote}
                  </p>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/hayatedonda"
                  target="_blank"
                  rel="noreferrer"
                  className="group block bg-background p-7 transition-colors hover:bg-foreground hover:text-inverse"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint group-hover:text-inverse/60">
                    X / DM
                  </p>
                  <p className="mt-3 text-base font-medium tracking-tight">
                    @hayatedonda
                  </p>
                  <p className="mt-2 text-xs text-muted group-hover:text-inverse/70">
                    {t.contact.xNote}
                  </p>
                </a>
              </li>
            </ul>

            <div className="border-t border-subtle pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {t.contact.responseTimeLabel}
              </p>
              <p className="mt-5 text-base leading-relaxed text-foreground/85">
                {t.contact.responseTime}
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
