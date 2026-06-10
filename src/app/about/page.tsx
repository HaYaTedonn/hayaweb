import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "鈴木 颯 / Hayate Suzuki — 業種を問わず、会社の困りごとを解決するフルスタックエンジニア。Webサイト・業務アプリ・Excel自動化・AI活用まで、どんなに小さなことからでも、ひとりで形にします。",
  alternates: {
    canonical: `${siteUrl}/about`,
    languages: {
      "ja-JP": `${siteUrl}/about`,
      en: `${siteUrl}/en/about`,
      "x-default": `${siteUrl}/about`,
    },
  },
};

export default function AboutPage() {
  return <AboutBody />;
}
