import type { Metadata } from "next";
import { AskBody } from "@/components/ask/AskBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ask",
  description:
    "Ask hayaweb — a static knowledge base chat (responses are currently Japanese).",
  openGraph: {
    locale: "en_US",
    title: "Ask — hayaweb",
    description:
      "A keyword-matched chat that answers about hayaweb (responses in Japanese).",
  },
  alternates: {
    canonical: `${siteUrl}/en/ask`,
    languages: {
      "ja-JP": `${siteUrl}/ask`,
      en: `${siteUrl}/en/ask`,
      "x-default": `${siteUrl}/ask`,
    },
  },
};

export default function AskPageEn() {
  return <AskBody />;
}
