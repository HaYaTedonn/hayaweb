import type { Metadata } from "next";
import { WorksBody } from "@/components/works/WorksBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Works",
  description:
    "これまで手がけた仕事の一例。業務統合システム、現場用iPadアプリ (FAR-Pad)、医療系プラットフォーム、社内Webツール、Excelの改善。業種はさまざま。紙やExcelで回していた作業を、使える形に変えてきたケーススタディ。",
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
