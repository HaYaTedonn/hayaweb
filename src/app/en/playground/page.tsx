import type { Metadata } from "next";
import { PlaygroundBody } from "@/components/playground/PlaygroundBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Play with the hero shader's parameters. Live WebGL editor with Simplex Noise + fBm.",
  openGraph: {
    locale: "en_US",
    title: "Playground — hayaweb",
    description:
      "Interactive WebGL playground. Tune the shader, edit GLSL live.",
  },
  alternates: {
    canonical: `${siteUrl}/en/playground`,
    languages: {
      "ja-JP": `${siteUrl}/playground`,
      en: `${siteUrl}/en/playground`,
      "x-default": `${siteUrl}/playground`,
    },
  },
};

export default function PlaygroundPageEn() {
  return <PlaygroundBody />;
}
