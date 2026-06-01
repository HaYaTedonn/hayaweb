import type { Metadata } from "next";
import { WorksBody } from "@/components/works/WorksBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Works",
  description:
    "建設業の業務統合システム、現場用iPadアプリ (FAR-Pad)、大手医療系プラットフォーム、社内Webツール、Excel業務改善。 紙とExcelで動いていた業務を、現場で使える形に変えてきたケーススタディ。",
  alternates: {
    canonical: `${siteUrl}/works`,
    languages: {
      "ja-JP": `${siteUrl}/works`,
      en: `${siteUrl}/en/works`,
      "x-default": `${siteUrl}/works`,
    },
  },
};

export default function WorksPage() {
  return <WorksBody />;
}
