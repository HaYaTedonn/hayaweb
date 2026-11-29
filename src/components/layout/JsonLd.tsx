import { siteUrl } from "@/lib/site";

const baseUrl = siteUrl;

/**
 * Schema.org structured data, emitted globally from <head>.
 * Three blocks:
 *   - Person  → 鈴木 颯 / Hayate Suzuki の人物情報
 *   - ProfessionalService → サービス提供者としての屋号 hayaweb
 *   - WebSite → サイト自体 (alternateName, publisher)
 */

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${baseUrl}/#person`,
  name: "鈴木 颯",
  alternateName: "Hayate Suzuki",
  givenName: "颯",
  familyName: "鈴木",
  url: baseUrl,
  image: `${baseUrl}/portrait.webp`,
  jobTitle: "Full-stack Engineer",
  description:
    "業種を問わず、会社の困りごとを解決するフルスタックエンジニア。 Webサイト / 業務アプリ / Excel自動化 / AI活用まで、どんなに小さなことからでも、ひとりで設計・開発します。",
  email: "mailto:h.suzuki.works77@gmail.com",
  sameAs: ["https://x.com/hayatedonda"],
  knowsAbout: [
    "Software Engineering",
    "Project Management",
    "Full-stack Development",
    "Business Process Improvement",
    "Workflow Digitalization",
    "PHP",
    "Laravel",
    "CodeIgniter",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "MySQL",
    "Swift",
    "SwiftUI",
    "PDFKit",
    "iPad Application Development",
    "VBA",
    "Excel Automation",
    "Generative AI Integration",
  ],
  worksFor: { "@id": `${baseUrl}/#org` },
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    addressLocality: "Tokyo",
  },
};

const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${baseUrl}/#org`,
  name: "hayaweb",
  alternateName: "hayaweb.jp",
  url: baseUrl,
  image: `${baseUrl}/opengraph-image`,
  logo: `${baseUrl}/icon`,
  founder: { "@id": `${baseUrl}/#person` },
  email: "mailto:h.suzuki.works77@gmail.com",
  areaServed: {
    "@type": "Country",
    name: "Japan",
  },
  serviceType: [
    "業務Webシステム開発",
    "現場のデジタル化",
    "iPadアプリ開発",
    "Excel・VBA 自動化",
    "Webサイト・LP制作",
    "AI 活用支援",
  ],
  priceRange: "¥80,000–¥3,000,000+",
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    addressLocality: "Tokyo",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "hayaweb Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "業務Webシステム開発",
          description:
            "PHP / Laravel / MySQL を中心に、ログイン・管理画面・データ登録・検索・集計・ファイルアップロードを備えた業務Webアプリを開発。",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "現場のデジタル化",
          description:
            "台帳・日報・写真管理・備品管理など、紙やExcelで回している現場の作業を、業種を問わずデジタル化。",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "iPadアプリ開発",
          description:
            "Swift / SwiftUI / PDFKit で PDF図面アプリ、現場入力アプリを開発。オフライン対応・複数端末同期。",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Excel・VBA 自動化",
          description: "既存のExcel業務を VBA・関数・シート設計で自動化。",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Webサイト・LP制作",
          description: "コーポレートサイト・LP・問い合わせフォーム・管理画面を一貫対応。",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI 活用支援",
          description:
            "ChatGPT / Claude / Cursor / GitHub Copilot を開発・業務工程に組み込み、効率化を設計・実装。",
        },
      },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "h.suzuki.works77@gmail.com",
    availableLanguage: ["ja", "en"],
    areaServed: "JP",
  },
  sameAs: ["https://x.com/hayatedonda"],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  name: "hayaweb",
  alternateName: "hayaweb.jp",
  url: baseUrl,
  inLanguage: ["ja-JP", "en"],
  publisher: { "@id": `${baseUrl}/#org` },
};

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw JSON in script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw JSON in script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw JSON in script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
    </>
  );
}

/**
 * Per-case `CreativeWork` JSON-LD, emitted from the case-study page.
 * Lightweight wrapper around a literal so the works/[slug] route can
 * inject case-specific structured data without duplicating the helper.
 */
export function CaseStudyJsonLd({
  slug,
  title,
  summary,
  period,
  category,
}: {
  slug: string;
  title: string;
  summary: string;
  period: string;
  category: string;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${baseUrl}/works/${slug}#case`,
    name: title,
    description: summary,
    url: `${baseUrl}/works/${slug}`,
    inLanguage: "ja-JP",
    creator: { "@id": `${baseUrl}/#person` },
    publisher: { "@id": `${baseUrl}/#org` },
    about: category,
    temporalCoverage: period,
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw JSON in script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

/**
 * `BreadcrumbList` for sub-pages. Pass the trail in order, root included.
 */
export function BreadcrumbJsonLd({ trail }: { trail: Array<{ name: string; url: string }> }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw JSON in script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}
