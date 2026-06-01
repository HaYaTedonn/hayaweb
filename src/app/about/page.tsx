import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "鈴木 颯 / Hayate Suzuki — 建設業務に強いフルスタックエンジニア。Webシステム・iPadアプリ・Excel自動化・AI活用を横断し、現場で本当に使える仕組みを一人で形にします。",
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
