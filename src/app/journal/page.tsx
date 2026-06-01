import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { posts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "実装の判断と、考えていることを残す技術記事。Next.js、WebGL、設計、運用。",
};

export default function JournalPage() {
  return (
    <>
      <Hero />
      <PostList />
    </>
  );
}

function Hero() {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-start justify-between">
          <p className="eyebrow">[ — / Journal ]</p>
          <p className="eyebrow hidden md:block">
            {posts.length.toString().padStart(2, "0")} entries
          </p>
        </div>
        <h1 className="mt-8 text-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium">
          Journal
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-7 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-foreground/85">
            実装の判断と、考えていることを書き残す場所。
            技術選定の背景、運用で見えた歪み、迷いを抱えながら進めた記録。
            完璧な答えではなく、現場で動かして得た知見を残します。
          </p>
          <p className="md:col-span-4 md:col-start-9 font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:self-end">
            Notes from
            <br />
            the engineering desk.
          </p>
        </div>
      </Container>
    </section>
  );
}

function PostList() {
  return (
    <section className="pt-20 pb-32 md:pt-28 md:pb-44">
      <Container>
        <ol className="border-t border-subtle">
          {posts.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <Link
                href={`/journal/${p.slug}`}
                className="group grid gap-4 border-b border-subtle py-10 transition-colors hover:bg-subtle/40 md:grid-cols-12 md:gap-10 md:py-14"
              >
                <div className="md:col-span-2 flex flex-col gap-1">
                  <time
                    dateTime={p.date}
                    className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint tabular-nums"
                  >
                    {formatDate(p.date)}
                  </time>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                    {p.readingTime}
                  </span>
                </div>
                <div className="md:col-span-7">
                  <h2 className="text-balance text-2xl md:text-3xl font-medium tracking-tight leading-snug transition-opacity group-hover:opacity-70">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm md:text-base leading-relaxed text-muted">
                    {p.description}
                  </p>
                </div>
                <div className="md:col-span-3 flex flex-wrap items-start gap-2 md:justify-end md:gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-foreground/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function formatDate(date: string): string {
  const d = new Date(date);
  return d.toISOString().slice(0, 10).replaceAll("-", ".");
}
