import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { LangBanner } from "@/components/layout/LangBanner";
import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { indexable, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteName = "hayaweb";
const description =
  "現場業務に強い、フルスタックエンジニア。 鈴木 颯 / Hayate Suzuki。 建設業の紙・Excel・PDF業務を、Webシステム / iPadアプリ / Excel自動化 / AI活用で効率化します。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — 鈴木 颯 / Hayate Suzuki`,
    template: `%s — ${siteName}`,
  },
  description,
  applicationName: siteName,
  authors: [{ name: "Hayate Suzuki", url: siteUrl }],
  creator: "Hayate Suzuki",
  keywords: [
    "hayaweb",
    "鈴木 颯",
    "Hayate Suzuki",
    "建設業 DX",
    "建設業務 システム化",
    "業務改善",
    "業務委託",
    "請負",
    "フリーランス",
    "フルスタックエンジニア",
    "Next.js",
    "React",
    "Laravel",
    "PHP",
    "MySQL",
    "Swift",
    "SwiftUI",
    "PDFKit",
    "iPad アプリ開発",
    "VBA",
    "Excel 自動化",
    "AI 活用",
    "東京",
    "Tokyo",
    "freelance engineer",
    "construction DX",
    "Japan",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName,
    title: `${siteName} — 鈴木 颯 / Hayate Suzuki`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@hayatedonda",
    title: `${siteName} — 鈴木 颯 / Hayate Suzuki`,
    description,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "ja-JP": siteUrl,
      en: `${siteUrl}/en`,
      "x-default": siteUrl,
    },
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "hayaweb — Journal RSS" },
      ],
    },
  },
  robots: indexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
        nocache: true,
      },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransitions>
      <html
        lang="ja"
        className={`${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable}`}
        suppressHydrationWarning
      >
        <head>
          <ThemeScript />
          <LangAttrSync />
        </head>
        <body className="min-h-screen flex flex-col">
          <SkipLink />
          <JsonLd />
          <SmoothScroll />
          <Cursor />
          <Header />
          <CommandPalette />
          <ServiceWorkerRegister />
          <main id="main" className="flex-1">
            <LangBanner />
            {children}
          </main>
          <Footer />
        </body>
      </html>
    </ViewTransitions>
  );
}

// Sync html[lang] with URL on client (path-based locale)
function LangAttrSync() {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: tiny shim run pre-hydration
      dangerouslySetInnerHTML={{
        __html: `(function(){var p=location.pathname;document.documentElement.lang=(p==='/en'||p.indexOf('/en/')===0)?'en':'ja';})();`,
      }}
    />
  );
}
