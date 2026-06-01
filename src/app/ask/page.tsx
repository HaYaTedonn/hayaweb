import type { Metadata } from "next";
import { AskBody } from "@/components/ask/AskBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ask",
  description:
    "hayaweb についての質問に答える静的知識ベース。料金、経歴、技術、受付状況など。",
  alternates: {
    canonical: `${siteUrl}/ask`,
    languages: {
      "ja-JP": `${siteUrl}/ask`,
      en: `${siteUrl}/en/ask`,
      "x-default": `${siteUrl}/ask`,
    },
  },
};

export default function AskPage() {
  return <AskBody />;
}
