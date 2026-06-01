import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Project inquiries, technical sparring, or estimates. I respond within 2 business days.",
  openGraph: {
    locale: "en_US",
    title: "Contact — hayaweb",
    description:
      "Reach out for a project, technical sparring, or an estimate. Response within 2 business days.",
  },
  alternates: {
    canonical: `${siteUrl}/en/contact`,
    languages: {
      "ja-JP": `${siteUrl}/contact`,
      en: `${siteUrl}/en/contact`,
      "x-default": `${siteUrl}/contact`,
    },
  },
};

export default function ContactPageEn() {
  return <ContactBody />;
}
