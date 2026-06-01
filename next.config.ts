import nextMdx from "@next/mdx";
import type { NextConfig } from "next";

const stage = process.env.STAGE ?? "dev";
const isOnamae = stage === "onamae";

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
    NEXT_PUBLIC_BASE_PATH: isOnamae ? "/hayaweb" : "",
  },

  ...(isOnamae
    ? {
        output: "export" as const,
        basePath: "/hayaweb",
        assetPrefix: "/hayaweb",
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
