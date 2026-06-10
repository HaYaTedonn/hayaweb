import type { Metadata } from "next";
import { WorksBody } from "@/components/works/WorksBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Works",
  description:
    "A few examples of past work across different industries: an operations system, a field iPad app (FAR-Pad), a medical platform, internal web tools, and Excel improvements. End-to-end case studies (details in Japanese).",
  openGraph: {
    locale: "en_US",
    title: "Works — hayaweb",
    description:
      "A few pieces of past work across industries — operations system, FAR-Pad iPad app, medical platform, internal tools.",
  },
  alternates: {
    canonical: `${siteUrl}/en/works`,
    languages: {
      "ja-JP": `${siteUrl}/works`,
      en: `${siteUrl}/en/works`,
      "x-default": `${siteUrl}/works`,
    },
  },
};

export default function WorksPageEn() {
  return <WorksBody />;
}
