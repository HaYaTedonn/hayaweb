import type { Metadata } from "next";
import { PlaygroundBody } from "@/components/playground/PlaygroundBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "WebGL シェーダーを直接いじって遊べるインタラクティブな実験場。Simplex Noise + fBm の流体ノイズシェーダー。",
  alternates: {
    canonical: `${siteUrl}/playground`,
    languages: {
      "ja-JP": `${siteUrl}/playground`,
      en: `${siteUrl}/en/playground`,
      "x-default": `${siteUrl}/playground`,
    },
  },
};

export default function PlaygroundPage() {
  return <PlaygroundBody />;
}
