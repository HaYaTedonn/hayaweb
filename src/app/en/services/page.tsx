import type { Metadata } from "next";
import { ServicesBody } from "@/components/services/ServicesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six offerings (web systems, construction DX, Excel/VBA, iPad apps, web production, AI integration) across three engagement shapes (monthly engagement, fixed-scope project, one-off advisory).",
  openGraph: {
    locale: "en_US",
    title: "Services — hayaweb",
    description:
      "Six offerings × three engagement shapes. End-to-end engineering from a solo practice.",
  },
  alternates: {
    canonical: `${siteUrl}/en/services`,
    languages: {
      "ja-JP": `${siteUrl}/services`,
      en: `${siteUrl}/en/services`,
      "x-default": `${siteUrl}/services`,
    },
  },
};

export default function ServicesPageEn() {
  return <ServicesBody />;
}
