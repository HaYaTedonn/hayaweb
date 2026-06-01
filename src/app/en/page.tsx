import type { Metadata } from "next";
import { HomeBody } from "@/components/home/HomeBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "hayaweb — Hayate Suzuki" },
  description:
    "Field-first, full-stack. Replacing the paper, Excel and PDF workflows of the construction industry with web systems, iPad apps, Excel automation, and AI — solo, end to end.",
  openGraph: {
    locale: "en_US",
    title: "hayaweb — Hayate Suzuki",
    description:
      "Field-first full-stack engineer from Tokyo. Web, iPad, Excel, and AI for the people on the ground.",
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
