import type { Metadata } from "next";
import { AboutBody } from "@/components/about/AboutBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hayate Suzuki — field-first full-stack engineer. Web systems, iPad apps, Excel automation and AI, woven into the realities of construction-industry workflows.",
  openGraph: {
    locale: "en_US",
    title: "About — hayaweb",
    description:
      "Hayate Suzuki — field-first full-stack engineer. Web, iPad, Excel, and AI matched to the field.",
  },
  alternates: {
    canonical: `${siteUrl}/en/about`,
    languages: {
      "ja-JP": `${siteUrl}/about`,
      en: `${siteUrl}/en/about`,
      "x-default": `${siteUrl}/about`,
    },
  },
};

export default function AboutPageEn() {
  return <AboutBody />;
}
