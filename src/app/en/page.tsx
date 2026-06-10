import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "hayaweb — Hayate Suzuki" },
  description:
    "A full-stack engineer who solves businesses' troubles, whatever the industry or size. Websites, business apps, Excel automation, and AI — from the smallest task, built solo, end to end.",
  openGraph: {
    locale: "en_US",
    title: "hayaweb — Hayate Suzuki",
    description:
      "Full-stack engineer from Tokyo. Any industry, any size — websites, apps, Excel, and AI, from the smallest task up.",
  },
  alternates: {
    canonical: `${siteUrl}/en`,
    languages: {
      "ja-JP": siteUrl,
      en: `${siteUrl}/en`,
      "x-default": siteUrl,
    },
  },
};

export default function HomePageEn() {
  return <HomeBody />;
}
