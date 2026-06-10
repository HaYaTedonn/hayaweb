import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "ご相談、お見積もり、ちょっとした質問まで。「こんなこと聞いていいのかな」でも大丈夫です。フォーム、もしくはメール・X DMから、お気軽にご連絡ください。",
  alternates: {
    canonical: `${siteUrl}/contact`,
    languages: {
      "ja-JP": `${siteUrl}/contact`,
      en: `${siteUrl}/en/contact`,
      "x-default": `${siteUrl}/contact`,
    },
  },
};

export default function ContactPage() {
  return <ContactBody />;
}
