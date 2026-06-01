import type { Metadata } from "next";
import { OfflineBody } from "@/components/offline/OfflineBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are offline.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${siteUrl}/en/offline`,
    languages: {
      "ja-JP": `${siteUrl}/offline`,
      en: `${siteUrl}/en/offline`,
      "x-default": `${siteUrl}/offline`,
    },
  },
};

export default function OfflinePageEn() {
  return <OfflineBody />;
}
