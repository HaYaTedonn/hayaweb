"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { fetchPinnedRepos, githubUsername, type Repo } from "@/lib/github";
import { useLocale } from "@/lib/i18n";

export function GithubActivity() {
  const { locale } = useLocale();
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchPinnedRepos(githubUsername).then((r) => {
      if (cancelled) return;
      setRepos(r);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="border-t border-subtle py-32 md:py-44">
      <Container>
        <div className="grid gap-2 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">[ 06 / GitHub ]</p>
          <div className="md:col-span-9 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-3xl text-balance text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              {locale === "en" ? "The hands keep moving." : "手は動いています。"}
            </h2>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-opacity hover:opacity-60"
            >
              github.com/{githubUsername} ↗
            </a>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          {loading ? (
            <Skeleton />
          ) : repos && repos.length > 0 ? (
            <RepoGrid repos={repos} />
          ) : (
            <EmptyState locale={locale} />
          )}
        </div>
      </Container>
    </section>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm bg-subtle sm:grid-cols-2">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="bg-background p-8 md:p-10">
          <div className="h-3 w-24 animate-pulse rounded bg-subtle" />
          <div className="mt-6 h-5 w-3/4 animate-pulse rounded bg-subtle" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-subtle" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-subtle" />
        </div>
      ))}
    </div>
  );
}

function RepoGrid({ repos }: { repos: Repo[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-sm bg-subtle sm:grid-cols-2">
      {repos.map((r) => (
        <li key={r.name}>
          <a
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="group block h-full bg-background p-8 transition-colors hover:bg-foreground hover:text-inverse md:p-10"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint group-hover:text-inverse/60">
                / repo
              </p>
              {r.stars > 0 ? (
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted group-hover:text-inverse/70">
                  ★ {r.stars}
                </p>
              ) : null}
            </div>
            <h3 className="mt-6 text-xl md:text-2xl font-medium tracking-tight">{r.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted group-hover:text-inverse/75">
              {r.description ?? "—"}
            </p>
            <div className="mt-8 flex items-center justify-between border-t border-subtle pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-faint group-hover:border-inverse/20 group-hover:text-inverse/60">
              <span>{r.language ?? "—"}</span>
              <span>updated {formatDate(r.pushedAt)}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({ locale }: { locale: "ja" | "en" }) {
  return (
    <div className="border border-dashed border-subtle p-10 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
        / Public repos not yet connected
      </p>
      <p className="mt-4 text-sm text-muted">
        {locale === "en"
          ? "GitHub account integration is in progress. Latest commits will appear here once it's connected."
          : "GitHub アカウントの連携準備中です。準備でき次第、最新コミットを表示します。"}
      </p>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().slice(0, 10).replaceAll("-", ".");
}
