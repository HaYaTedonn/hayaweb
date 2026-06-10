import type { Metadata } from "next";
import { ServicesBody } from "@/components/services/ServicesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "業務Webシステム / 現場のデジタル化 / Excel・VBA / iPadアプリ / Web制作 / AI活用。業種も規模も問いません。6つの領域と、業務委託・請負・スポット相談の3つの関わり方。小さな依頼ほど歓迎です。",
  alternates: {
    canonical: `${siteUrl}/services`,
    languages: {
      "ja-JP": `${siteUrl}/services`,
      en: `${siteUrl}/en/services`,
      "x-default": `${siteUrl}/services`,
    },
  },
};

export default function ServicesPage() {
  return <ServicesBody />;
}
