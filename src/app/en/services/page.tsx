import type { Metadata } from "next";
import { ServicesBody } from "@/components/services/ServicesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six things I do (business web systems, digitalizing the field, Excel/VBA, iPad apps, web production, AI) across three ways to work (monthly engagement, fixed-scope project, one-off advisory). Any industry, any size — the smaller the question, the more welcome.",
  openGraph: {
    locale: "en_US",
    title: "Services — hayaweb",
    description:
      "Six things I do, three ways to work. Any industry, any size — from the smallest task, built solo.",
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
