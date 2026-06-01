"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { asset } from "@/lib/asset";
import { useLocale } from "@/lib/i18n";

export function PressKitBody() {
  const { t } = useLocale();
  const pk = t.pressKit;

  return (
    <>
      <section className="pt-32 md:pt-40">
        <Container>
          <div className="flex items-start justify-between">
            <p className="eyebrow">{pk.eyebrow}</p>
            <p className="eyebrow hidden md:block">{pk.sideNote}</p>
          </div>
          <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
            {pk.title}
          </h1>
          <p className="mt-12 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/85">
            {pk.sub}
          </p>
        </Container>
      </section>

      {/* Bio */}
      <section className="border-t border-subtle py-28 md:py-36 mt-20 md:mt-28">
        <Container>
          <Reveal>
            <div className="grid gap-2 md:grid-cols-12">
              <p className="eyebrow md:col-span-3">{pk.bioEyebrow}</p>
              <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                {pk.bioTitle}
              </h2>
            </div>
          </Reveal>

          <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 md:grid-cols-2">
            <Reveal className="bg-background p-10 md:p-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {pk.bioShortLabel}
              </p>
              <p className="mt-8 text-base md:text-[17px] leading-[1.9] text-foreground/90">
                {pk.bioShort}
              </p>
              <CopyButton text={pk.bioShort} />
            </Reveal>
            <Reveal delay={0.1} className="bg-background p-10 md:p-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {pk.bioStandardLabel}
              </p>
              <p className="mt-8 text-base md:text-[17px] leading-[1.9] text-foreground/90">
                {pk.bioStandard}
              </p>
              <CopyButton text={pk.bioStandard} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Assets */}
      <section className="border-t border-subtle py-28 md:py-36">
        <Container>
          <Reveal>
            <div className="grid gap-2 md:grid-cols-12">
              <p className="eyebrow md:col-span-3">{pk.assetsEyebrow}</p>
              <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                {pk.assetsTitle}
              </h2>
            </div>
          </Reveal>

          <div className="mt-20 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
            <Reveal y={28} className="md:col-span-5">
              <figure className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-subtle">
                <Image
                  src={asset("/portrait.webp")}
                  alt="鈴木 颯 / Hayate Suzuki"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>

            <Reveal delay={0.1} y={28} className="md:col-span-7">
              <ul className="grid gap-px overflow-hidden rounded-sm bg-subtle">
                {pk.assets.map((a) => (
                  <li key={a.label} className="bg-background p-6 md:p-8">
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1">
                        <p className="text-base md:text-lg font-medium tracking-tight">
                          {a.label}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {a.desc}
                        </p>
                        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                          {a.ext}
                          {a.size ? ` · ${a.size}` : ""}
                        </p>
                      </div>
                      <a
                        href={asset(a.href)}
                        download
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-[12px] font-medium transition-colors hover:bg-foreground hover:text-inverse"
                      >
                        <span>Download</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-y-0.5"
                        >
                          ↓
                        </span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Facts */}
      <section className="border-t border-subtle py-28 md:py-36">
        <Container>
          <Reveal>
            <div className="grid gap-2 md:grid-cols-12">
              <p className="eyebrow md:col-span-3">{pk.factsEyebrow}</p>
              <h2 className="md:col-span-9 max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                {pk.factsTitle}
              </h2>
            </div>
          </Reveal>

          <dl className="mt-20 grid gap-px overflow-hidden rounded-sm bg-subtle md:mt-24 sm:grid-cols-2 lg:grid-cols-4">
            {pk.facts.map((f) => (
              <div key={f.label} className="bg-background p-6 md:p-7">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  / {f.label}
                </dt>
                <dd className="mt-3 text-sm md:text-[15px] leading-snug break-words">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-16 max-w-2xl text-sm leading-relaxed text-muted">
            {pk.contactNote}
          </p>
        </Container>
      </section>
    </>
  );
}

function CopyButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
      }}
      className="group mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-[12px] font-medium transition-colors hover:bg-foreground hover:text-inverse"
    >
      <span>Copy</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-110"
      >
        ⌘
      </span>
    </button>
  );
}
