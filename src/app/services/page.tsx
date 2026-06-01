import type { Metadata } from "next";
import { ServicesBody } from "@/components/services/ServicesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Webシステム / 建設業務DX / Excel・VBA / iPadアプリ / Web制作 / AI活用 — 6つの提供領域と、業務委託・請負・スポット相談の3つの関わり方。",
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
