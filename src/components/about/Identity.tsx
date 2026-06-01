import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { asset } from "@/lib/asset";

const links = [
  { label: "Email", href: "mailto:h.suzuki.works77@gmail.com", external: false },
  { label: "X", href: "https://x.com/hayatedonda", external: true },
  { label: "GitHub", href: "https://github.com/", external: true, todo: true },
  { label: "Zenn", href: "https://zenn.dev/", external: true, todo: true },
  { label: "Qiita", href: "https://qiita.com/", external: true, todo: true },
] as const;

export function Identity() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal y={36} duration={1.2} className="md:col-span-5 lg:col-span-4">
            <Portrait />
          </Reveal>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col justify-between">
            <Reveal delay={0.1}>
              <p className="eyebrow">[ 01 / About ]</p>
              <h1 className="mt-6 text-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium">
                鈴木 颯
                <span className="block text-muted">Hayate Suzuki</span>
              </h1>
            </Reveal>

            <Reveal delay={0.25} className="mt-12 md:mt-0">
              <dl className="grid grid-cols-3 gap-6 border-t border-subtle pt-6 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    Role
                  </dt>
                  <dd className="mt-2">Engineer × PM</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    Base
                  </dt>
                  <dd className="mt-2">Tokyo, JP</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    Mode
                  </dt>
                  <dd className="mt-2">Full-remote</dd>
                </div>
              </dl>

              <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className="group inline-flex items-center gap-1.5 transition-opacity hover:opacity-60"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-faint transition-transform group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                      {"todo" in link && link.todo ? (
                        <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                          (tbd)
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Portrait() {
  return (
    <figure className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-subtle sm:aspect-[3/4] md:aspect-[9/16]">
      <Image
        src={asset("/portrait.webp")}
        alt="鈴木 颯 / Hayate Suzuki"
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 42vw, 100vw"
        priority
        className="image-zoom object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/85 mix-blend-difference">
        <span>Hayate Suzuki</span>
        <span>2026 / JP</span>
      </figcaption>
    </figure>
  );
}
