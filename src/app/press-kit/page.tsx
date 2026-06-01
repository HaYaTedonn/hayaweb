import type { Metadata } from "next";
import { PressKitBody } from "@/components/press-kit/PressKitBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "媒体掲載・登壇紹介・寄稿時にお使いいただける hayaweb / 鈴木 颯 のロゴ・ポートレート・bio (JP/EN) を集約したプレスキット。",
  alternates: {
    canonical: `${siteUrl}/press-kit`,
    languages: {
      "ja-JP": `${siteUrl}/press-kit`,
      en: `${siteUrl}/en/press-kit`,
      "x-default": `${siteUrl}/press-kit`,
    },
  },
};

export default function PressKitPage() {
  return <PressKitBody />;
}
