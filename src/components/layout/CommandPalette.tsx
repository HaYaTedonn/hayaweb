"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getLocaleFromPath, localizeHref } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { siteUrl } from "@/lib/site";
import { caseStudies } from "@/lib/works";

type Item = {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  hint?: string;
  action: () => void;
  /** Japanese-or-aliases search keywords. cmdk matches against value. */
  keywords?: string;
};

const BIO_SHORT =
  "鈴木 颯（Hayate Suzuki）。業種を問わず、会社の困りごとを解決するフルスタックエンジニア。Webサイト・業務アプリ・Excelの自動化・AIの活用まで、小さなことからひとりで設計・実装している。屋号は hayaweb。";

const SITE_URL = siteUrl;

function copy(text: string): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    return Promise.resolve();
  }
  return navigator.clipboard.writeText(text).catch(() => undefined);
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const locale = getLocaleFromPath(usePathname());
  const { setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => () => {
    setOpen(false);
    router.push(localizeHref(href, locale));
  };

  const items = useMemo<Item[]>(() => {
    const caseItems: Item[] = caseStudies.map((c) => ({
      id: `nav-works-${c.slug}`,
      group: "Works",
      label: `Works / ${c.title.jp}`,
      hint: c.category,
      action: go(`/works/${c.slug}`),
      keywords: `${c.slug} ${c.client} ${c.stack.join(" ")} ケーススタディ`,
    }));

    return [
      // ── Navigation ──
      {
        id: "nav-top",
        group: "Navigation",
        label: "Top",
        shortcut: "G T",
        action: go("/"),
        keywords: "ホーム home トップ",
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "About",
        shortcut: "G A",
        action: go("/about"),
        keywords: "自己紹介 経歴 プロフィール",
      },
      {
        id: "nav-works",
        group: "Navigation",
        label: "Works",
        shortcut: "G W",
        action: go("/works"),
        keywords: "実績 ポートフォリオ 案件 ケーススタディ",
      },
      {
        id: "nav-services",
        group: "Navigation",
        label: "Services",
        shortcut: "G S",
        action: go("/services"),
        keywords: "サービス 料金 提供領域 業務委託",
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        shortcut: "G C",
        action: go("/contact"),
        keywords: "問い合わせ 連絡 相談",
      },
      {
        id: "nav-press-kit",
        group: "Navigation",
        label: "Press Kit",
        hint: "ロゴ・ポートレート・bio",
        action: go("/press-kit"),
        keywords: "プレスキット 素材 ダウンロード bio",
      },

      // ── Works (case studies) ──
      ...caseItems,

      // ── Engineering / Site ──
      {
        id: "nav-journal",
        group: "Engineering",
        label: "Journal",
        hint: "技術記事",
        action: go("/journal"),
        keywords: "ブログ blog 記事",
      },
      {
        id: "nav-journal-built",
        group: "Engineering",
        label: "Journal / hayaweb.jp を、ゼロから組んだ話",
        action: go("/journal/how-i-built-hayaweb"),
        keywords: "next.js tailwind",
      },
      {
        id: "nav-journal-shader",
        group: "Engineering",
        label: "Journal / ヒーローシェーダーを 300 行で書いた話",
        action: go("/journal/webgl-hero-shader"),
        keywords: "webgl shader glsl simplex noise",
      },
      {
        id: "nav-journal-contracts",
        group: "Engineering",
        label: "Journal / 業務委託と請負、僕の使い分け方",
        action: go("/journal/freelance-contracts"),
        keywords: "契約 業務委託 請負",
      },
      {
        id: "nav-playground",
        group: "Engineering",
        label: "Playground",
        hint: "WebGL シェーダーを直接いじる",
        action: go("/playground"),
        keywords: "shader webgl 実験",
      },
      {
        id: "nav-particles",
        group: "Engineering",
        label: "Lab / Particles",
        hint: "Three.js 6000粒子インタラクティブ",
        action: go("/lab/particles"),
        keywords: "three.js r3f particle",
      },
      {
        id: "nav-colophon",
        group: "Engineering",
        label: "Colophon",
        hint: "このサイトの作り方",
        action: go("/colophon"),
        keywords: "技術スタック stack",
      },
      {
        id: "nav-ask",
        group: "Engineering",
        label: "Ask",
        hint: "hayaweb に質問する",
        action: go("/ask"),
        keywords: "質問 chat",
      },

      // ── Site meta ──
      {
        id: "nav-now",
        group: "Site",
        label: "Now",
        hint: "今、何をしているか",
        action: go("/now"),
        keywords: "近況",
      },
      {
        id: "nav-uses",
        group: "Site",
        label: "Uses",
        hint: "開発に使っているもの",
        action: go("/uses"),
        keywords: "道具 ツール",
      },

      // ── Theme ──
      {
        id: "theme-light",
        group: "Theme",
        label: "Light mode",
        action: () => {
          setOpen(false);
          setTheme("light");
        },
        keywords: "ライト 明るい",
      },
      {
        id: "theme-dark",
        group: "Theme",
        label: "Dark mode",
        action: () => {
          setOpen(false);
          setTheme("dark");
        },
        keywords: "ダーク 暗い 黒",
      },

      // ── Contact ──
      {
        id: "social-email",
        group: "Contact",
        label: "Email アドレスをコピー",
        hint: "h.suzuki.works77@gmail.com",
        action: async () => {
          await copy("h.suzuki.works77@gmail.com");
          setOpen(false);
        },
        keywords: "メール copy",
      },
      {
        id: "social-mailto",
        group: "Contact",
        label: "Email を起動",
        action: () => {
          setOpen(false);
          window.location.href = "mailto:h.suzuki.works77@gmail.com";
        },
        keywords: "mailto メール 起動",
      },
      {
        id: "social-x",
        group: "Contact",
        label: "X @hayatedonda を開く",
        action: () => {
          setOpen(false);
          window.open("https://x.com/hayatedonda", "_blank", "noopener");
        },
        keywords: "twitter sns",
      },

      // ── Actions ──
      {
        id: "act-copy-url",
        group: "Actions",
        label: "現在のページURLをコピー",
        action: async () => {
          await copy(typeof window !== "undefined" ? window.location.href : SITE_URL);
          setOpen(false);
        },
        keywords: "url コピー link",
      },
      {
        id: "act-copy-bio",
        group: "Actions",
        label: "Bio (短め) をコピー",
        hint: "約100字",
        action: async () => {
          await copy(BIO_SHORT);
          setOpen(false);
        },
        keywords: "プロフィール 紹介文 bio",
      },
      {
        id: "act-print",
        group: "Actions",
        label: "このページを印刷 / PDF化",
        action: () => {
          setOpen(false);
          window.print();
        },
        keywords: "print pdf 出力",
      },
      {
        id: "act-surprise",
        group: "Actions",
        label: "Surprise me — ランダムに 1 ページ",
        hint: "気まぐれに飛びたいときに",
        action: () => {
          const routes = [
            "/about",
            "/works",
            "/services",
            "/journal",
            "/lab/particles",
            "/playground",
            "/now",
            "/uses",
            "/colophon",
            "/ask",
            "/press-kit",
            ...caseStudies.map((c) => `/works/${c.slug}`),
          ];
          const target = routes[Math.floor(Math.random() * routes.length)];
          setOpen(false);
          router.push(localizeHref(target, locale));
        },
        keywords: "random ランダム おすすめ",
      },
    ];
  }, [router, setTheme, locale]);

  const grouped = useMemo(
    () =>
      items.reduce<Record<string, Item[]>>((acc, item) => {
        (acc[item.group] ??= []).push(item);
        return acc;
      }, {}),
    [items],
  );

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[15vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-foreground/30" aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Command
              label="Command palette"
              loop
              className="overflow-hidden rounded-xl border border-subtle bg-background shadow-2xl shadow-foreground/10"
            >
              <div className="flex items-center gap-3 border-b border-subtle px-5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint"
                >
                  ⌘K
                </span>
                <Command.Input
                  placeholder="移動 / アクションを検索…"
                  className="flex-1 bg-transparent py-5 text-base outline-none placeholder:text-faint"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint transition-opacity hover:opacity-100 hover:text-foreground"
                  aria-label="閉じる"
                >
                  esc
                </button>
              </div>

              <Command.List className="max-h-[55vh] overflow-y-auto p-2">
                <Command.Empty className="py-10 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                  該当なし
                </Command.Empty>

                {Object.entries(grouped).map(([groupName, groupItems]) => (
                  <Command.Group
                    key={groupName}
                    heading={groupName}
                    className="px-2 py-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.22em] [&_[cmdk-group-heading]]:text-faint"
                  >
                    {groupItems.map((item) => (
                      <Command.Item
                        key={item.id}
                        value={`${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`}
                        onSelect={item.action}
                        className="group flex cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm aria-selected:bg-subtle"
                      >
                        <span className="font-medium tracking-tight truncate">{item.label}</span>
                        {item.hint ? (
                          <span className="text-xs text-muted truncate">{item.hint}</span>
                        ) : null}
                        {item.shortcut ? (
                          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                            {item.shortcut}
                          </span>
                        ) : null}
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}
              </Command.List>

              <div className="flex items-center justify-between border-t border-subtle px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                <span>↑↓ で選択 · ↵ で実行</span>
                <span>hayaweb — Command palette</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function CommandPaletteTrigger() {
  const [isMac, setIsMac] = useState(true);
  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/.test(navigator.platform));
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
      }}
      aria-label="Command palette を開く"
      className="hidden md:inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:border-foreground/40 hover:text-foreground"
    >
      <span aria-hidden="true">{isMac ? "⌘" : "Ctrl"}</span>
      <span>K</span>
    </button>
  );
}
