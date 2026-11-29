import nextMdx from "@next/mdx";
import type { NextConfig } from "next";

const stage = process.env.STAGE ?? "dev";
// onamae  : 旧・暫定設置（https://…onamaeweb.jp/hayaweb/ の下）
// hayaweb : 本番（https://hayaweb.jp/hp/ の下）。どちらも静的に書き出してサーバーへ置く
//   hayaweb.jp の直下は空けておき、/hp/（このサイト）・/taiko/・/dongaihiroba/ が並ぶ（2026-11-29〜）
const isOnamae = stage === "onamae";
const isStaticExport = isOnamae || stage === "hayaweb";
const basePath = isOnamae ? "/hayaweb" : stage === "hayaweb" ? "/hp" : "";

// NOTE: Turbopack requires serializable plugin references (strings),
// not function imports. The MDX runtime resolves these names from node_modules.
const withMDX = nextMdx({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [["remark-gfm", {}]],
    rehypePlugins: [
      [
        "rehype-pretty-code",
        {
          theme: {
            light: "github-light",
            dark: "github-dark-dimmed",
          },
          keepBackground: false,
        },
      ],
    ],
  },
});

const baseConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],

  // Expose basePath to client code so asset() helper can prefix public-folder URLs.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  ...(isStaticExport
    ? {
        output: "export" as const,
        ...(basePath ? { basePath, assetPrefix: basePath } : {}),
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"] as const,
        },
        turbopack: {},
      }),
};

export default withMDX(baseConfig);
