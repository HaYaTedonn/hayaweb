import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import {
  BreadcrumbJsonLd,
  CaseStudyJsonLd,
} from "@/components/layout/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CaseVisual } from "@/components/works/CaseVisual";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/works";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: c.title.jp,
    description: c.summary,
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const next = getNextCaseStudy(c.slug);

  return (
    <article>
      <CaseStudyJsonLd
        slug={c.slug}
        title={c.title.jp}
        summary={c.summary}
        period={c.period}
        category={c.category}
      />
      <BreadcrumbJsonLd
        trail={[
          { name: "Top", url: "/" },
          { name: "Works", url: "/works" },
          { name: c.title.jp, url: `/works/${c.slug}` },
        ]}
      />
      <CaseHero study={c} />
      <CaseMeta study={c} />
      <CaseSection no="01" title="Challenge" en="課題">
        <ul className="space-y-4 text-base md:text-lg leading-relaxed text-foreground/90">
          {c.challenges.map((item) => (
            <li key={item} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-3 inline-block h-px w-6 shrink-0 bg-foreground"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection no="02" title="Approach" en="アプローチ">
        <div className="space-y-12 md:space-y-16">
          {c.approach.map((step, i) => (
            <div
              key={step.title}
              className="grid gap-6 md:grid-cols-12 md:gap-10"
            >
              <p className="md:col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                / {String(i + 1).padStart(2, "0")}
              </p>
              <div className="md:col-span-10">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight leading-snug">
                  {step.title}
                </h3>
                <p className="mt-4 text-base md:text-[17px] leading-[1.9] text-foreground/85">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection no="03" title="Solution" en="成果物">
        <CaseVisual accent={c.accent} label="System overview (placeholder)" />
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
          / NDA配慮のため抽象ビジュアル。実画面は守秘範囲で個別共有可。
        </p>
      </CaseSection>

      <CaseResults study={c} />

      <CaseSection no="05" title="Tech Detail" en="技術詳細">
        <ul className="space-y-4 text-base md:text-[17px] leading-[1.9] text-foreground/85">
          {c.techDetails.map((item) => (
            <li key={item} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-3 inline-block h-px w-6 shrink-0 bg-faint"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection no="06" title="Reflection" en="振り返り">
        <blockquote className="editorial-pullquote not-italic">
          {c.reflection}
        </blockquote>
      </CaseSection>

      {next ? <NextCase study={next} /> : null}
    </article>
  );
}

function CaseHero({ study: c }: { study: ReturnType<typeof getCaseStudy> & object }) {
  return (
    <section className="pt-32 md:pt-40">
      <Container>
        <div className="flex items-center justify-between">
          <p className="eyebrow">[ Case {c.no} / {c.category} ]</p>
          <Link
            href="/works"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-opacity hover:opacity-60"
          >
            ← All works
          </Link>
        </div>

        <h1 className="mt-8 max-w-5xl text-balance text-[clamp(2.25rem,6vw,5rem)] font-medium tracking-tight leading-[1.1]">
          {c.title.jp}
        </h1>
        <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
          {c.title.en}
        </p>

        <p className="editorial-dropcap mt-10 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/85">
          {c.summary}
        </p>

        <div className="mt-16">
          <CaseVisual
            accent={c.accent}
            label={c.client}
            viewTransitionName={`case-visual-${c.slug}`}
          />
        </div>
      </Container>
    </section>
  );
}

function CaseMeta({ study: c }: { study: ReturnType<typeof getCaseStudy> & object }) {
  const rows = [
    { label: "Client", value: c.client },
    { label: "Period", value: c.period },
    { label: "Role", value: c.role },
    { label: "Team", value: c.team },
    { label: "Stack", value: c.stack.join(" · ") },
  ];

  return (
    <section className="py-20 md:py-28">
      <Container>
        <dl className="grid gap-px overflow-hidden rounded-sm bg-subtle grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {rows.map((r) => (
            <div key={r.label} className="bg-background p-6 md:p-7">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                / {r.label}
              </dt>
              <dd className="mt-3 text-sm md:text-[15px] leading-snug">{r.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function CaseSection({
  no,
  title,
  en,
  children,
}: { no: string; title: string; en: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-subtle py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal as="div" className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              / {no}
            </p>
            <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight leading-tight">
              {title}
            </h2>
            <p className="mt-2 text-sm text-muted">{en}</p>
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-9">
            {children}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function CaseResults({ study: c }: { study: ReturnType<typeof getCaseStudy> & object }) {
  return (
    <section className="border-t border-subtle py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <header className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              / 04
            </p>
            <h2 className="mt-5 text-2xl md:text-3xl font-medium tracking-tight leading-tight">
              Results
            </h2>
            <p className="mt-2 text-sm text-muted">数字での成果</p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              ※ 守秘範囲で調整した推定値を含む
            </p>
          </header>
          <div className="md:col-span-9">
            <ul className="grid gap-px overflow-hidden rounded-sm bg-subtle sm:grid-cols-2 lg:grid-cols-3">
              {c.results.map((r) => (
                <li key={r.metric} className="bg-background p-7 md:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                    {r.metric}
                  </p>
                  <p className="mt-5 text-xl md:text-2xl font-medium tracking-tight leading-snug">
                    {r.value}
                  </p>
                  {r.note ? (
                    <p className="mt-3 text-xs text-muted">{r.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function NextCase({ study: n }: { study: ReturnType<typeof getCaseStudy> & object }) {
  return (
    <section className="border-t border-subtle py-32 md:py-48">
      <Container>
        <p className="eyebrow">[ Next case ]</p>
        <Link
          href={`/works/${n.slug}`}
          className="group mt-10 block"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Case {n.no} / {n.category}
          </p>
          <h2 className="mt-6 max-w-4xl text-balance text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] transition-opacity group-hover:opacity-60">
            {n.title.jp}
          </h2>
          <div className="mt-10 inline-flex items-center gap-3 text-[13px] font-medium">
            Read next case
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </div>
        </Link>

        <div className="mt-20 flex items-center justify-between border-t border-subtle pt-8">
          <Link
            href="/works"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-opacity hover:opacity-60"
          >
            ← All works
          </Link>
          <Button href="/contact" variant="minimal">
            案件のご相談はこちら
          </Button>
        </div>
      </Container>
    </section>
  );
}
