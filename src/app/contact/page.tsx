import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "案件のご相談、お見積もり、その他のお問い合わせ。フォームから送信、もしくはメール・X DMから直接ご連絡ください。",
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
