export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: readonly string[];
};

export const posts: readonly Post[] = [
  {
    slug: "freelance-contracts",
    title: "業務委託と請負、僕の使い分け方",
    description:
      "5年で見えてきた、月額契約と単発契約の見極めポイント。スコープ、コミュニケーション、リスクの取り方の違いを言語化する。",
    date: "2026-05-29",
    readingTime: "6 min",
    tags: ["Business", "Freelance"],
  },
  {
    slug: "webgl-hero-shader",
    title: "ヒーローシェーダーを 300 行で書いた話",
    description:
      "OGL + GLSL で組んだ流体ノイズシェーダーの設計。fBm、Simplex Noise、ダークモード補間、reduced-motion 対応まで。",
    date: "2026-05-29",
    readingTime: "10 min",
    tags: ["WebGL", "GLSL", "Performance"],
  },
  {
    slug: "how-i-built-hayaweb",
    title: "hayaweb.jp を、ゼロから組んだ話",
    description:
      "Next.js 16 + Tailwind 4 + WebGL + Motion で、テンプレートを使わずに個人事業サイトを設計・実装した記録。なぜこの技術を選んだのか、何を捨てたのか。",
    date: "2026-05-29",
    readingTime: "8 min",
    tags: ["Next.js", "WebGL", "Architecture"],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
