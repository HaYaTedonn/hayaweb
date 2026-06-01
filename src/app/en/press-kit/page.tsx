import type { Metadata } from "next";
import { PressKitBody } from "@/components/press-kit/PressKitBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Assets for media coverage, talks, and guest writing — logos, portrait, and bios (JP/EN) for hayaweb / Hayate Suzuki.",
  openGraph: {
    locale: "en_US",
    title: "Press Kit — hayaweb",
    description:
      "Logos, portrait, and bios for hayaweb / Hayate Suzuki.",
  },
  alternates: {
    canonical: `${siteUrl}/en/press-kit`,
    languages: {
      "ja-JP": `${siteUrl}/press-kit`,
      en: `${siteUrl}/en/press-kit`,
      "x-default": `${siteUrl}/press-kit`,
    },
  },
};

export default function PressKitPageEn() {
  return <PressKitBody />;
}
