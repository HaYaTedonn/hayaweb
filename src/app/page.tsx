import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "hayaweb — 鈴木 颯 / Hayate Suzuki",
  },
  description:
    "現場業務に強い、フルスタックエンジニア。 建設業の紙・Excel・PDF業務を、Webシステム / iPadアプリ / Excel自動化 / AI活用で効率化します。要件定義から運用まで、一人で形に。",
  alternates: {
    canonical: siteUrl,
    languages: {
      "ja-JP": siteUrl,
      en: `${siteUrl}/en`,
      "x-default": siteUrl,
    },
  },
};

export default function Home() {
  return <HomeBody />;
}
