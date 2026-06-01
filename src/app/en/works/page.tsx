import type { Metadata } from "next";
import { WorksBody } from "@/components/works/WorksBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Construction operations systems, a field iPad app (FAR-Pad), a major medical platform, internal web tools, and Excel automation. End-to-end case studies (details in Japanese).",
  openGraph: {
    locale: "en_US",
    title: "Works — hayaweb",
    description:
      "Construction operations, FAR-Pad iPad app, medical platform, internal tools — end-to-end case studies.",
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
