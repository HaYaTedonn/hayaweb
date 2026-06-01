"use client";

import { usePathname } from "next/navigation";
import { getLocaleFromPath, type Locale, localizeHref } from "@/lib/locale-config";

export {
  addLocalePrefix,
  enAvailablePaths,
  getLocaleFromPath,
  type Locale,
  localizeHref,
  stripLocalePrefix,
} from "@/lib/locale-config";

type Dict = {
  nav: { about: string; works: string; services: string; contact: string };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    sub: string;
    en1: string;
    en2: string;
    cta: string;
    scroll: string;
  };
  badge: {
    open: string;
    limited: string;
    closed: string;
    window: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    sub: string;
    items: Array<{ no: string; title: string; jp: string; desc: string }>;
  };
  visitor: {
    eyebrow: string;
    title: string;
    sideNote: string;
    segments: Array<{
      no: string;
      tag: string;
      title: string;
      desc: string;
      cta1: { label: string; href: string };
      cta2: { label: string; href: string };
    }>;
  };
  voices: {
    eyebrow: string;
    title: string;
    sideNote: string;
    intro: string;
    emptyLabel: string;
    emptyText: string;
    items: Array<{
      quote: string;
      role: string;
      context: string;
    }>;
  };
  manifesto: {
    eyebrow: string;
    text: string;
    sub: string;
    aboutCta: string;
    worksCta: string;
  };
  footer: {
    studio: string;
    work: string;
    engineering: string;
    site: string;
    connect: string;
    description: string;
    location: string;
    copyright: string;
  };
  langBanner: {
    text: string;
  };
  about: {
    eyebrow: string;
    role: string;
    base: string;
    mode: string;
    storyEyebrow: string;
    storyTitle: string;
    storyJaOnly: string;
    timelineEyebrow: string;
    timelineTitle: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillsGroups: Array<{ label: string; items: string[] }>;
    stanceEyebrow: string;
    stanceTitle: string;
    stanceWill: string;
    stanceWont: string;
    stanceWillItems: string[];
    stanceWontItems: string[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaContact: string;
    ctaWorks: string;
  };
  works: {
    eyebrow: string;
    title: string;
    casesLabel: string;
    sub: string;
    sideNote: string;
    readCase: string;
  };
  services: {
    eyebrow: string;
    title: string;
    sub: string;
    pickShape: string;
    threeWays: string;
    offeringsEyebrow: string;
    offeringsTitle: string;
    offeringsSub: string;
    offerings: Array<{
      no: string;
      label: string;
      jp: string;
      desc: string;
      tags: string[];
    }>;
    menuEyebrow: string;
    menuTitle: string;
    menu: Array<{
      no: string;
      label: string;
      jp: string;
      headline: string;
      desc: string;
      bullets: string[];
      price: string;
      pricingNote: string;
    }>;
    priceLabel: string;
    processEyebrow: string;
    processTitle: string;
    processSub: string;
    processSteps: Array<{
      no: string;
      title: string;
      desc: string;
      span: string;
    }>;
    pricingEyebrow: string;
    pricingTitle: string;
    pricingIncludes: string;
    pricingExtra: string;
    pricingIncludesItems: string[];
    pricingExtraItems: string[];
    pricingNote: string;
    faqEyebrow: string;
    faqTitle: string;
    faqs: Array<{ q: string; a: string }>;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaContact: string;
    ctaWorks: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    replyWithin: string;
    tellMe: string;
    inquiryFormLabel: string;
    inquiryFormTitle: string;
    directLabel: string;
    directTitle: string;
    emailNote: string;
    xNote: string;
    responseTimeLabel: string;
    responseTime: string;
    form: {
      name: string;
      email: string;
      company: string;
      typeLabel: string;
      message: string;
      messagePlaceholder: string;
      budget: string;
      budgetPlaceholder: string;
      schedule: string;
      schedulePlaceholder: string;
      source: string;
      required: string;
      optional: string;
      select: string;
      submit: string;
      submitting: string;
      submitHint: string;
      errorBanner: string;
      successLabel: string;
      successTitle: string;
      successDesc: string;
      inquiryTypes: Array<{ value: string; label: string }>;
      sources: Array<{ value: string; label: string }>;
    };
  };
  colophon: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
    stackEyebrow: string;
    stackTitle: string;
    principlesEyebrow: string;
    principlesTitle: string;
    principles: Array<{ no: string; title: string; desc: string }>;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaContact: string;
    ctaAbout: string;
  };
  now: {
    eyebrow: string;
    title: string;
    updatedLabel: string;
    sub: string;
    sections: Array<{ no: string; label: string; jp: string; items: string[] }>;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaContact: string;
    ctaUses: string;
  };
  uses: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaContact: string;
    ctaNow: string;
    groupLabels: Record<string, string>;
  };
  ask: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
  };
  playground: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
  };
  lab: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
  };
  pressKit: {
    eyebrow: string;
    sideNote: string;
    title: string;
    sub: string;
    bioEyebrow: string;
    bioTitle: string;
    bioShortLabel: string;
    bioStandardLabel: string;
    bioShort: string;
    bioStandard: string;
    assetsEyebrow: string;
    assetsTitle: string;
    assets: Array<{
      label: string;
      desc: string;
      href: string;
      ext: string;
      size?: string;
    }>;
    factsEyebrow: string;
    factsTitle: string;
    facts: Array<{ label: string; value: string }>;
    contactNote: string;
  };
  offline: {
    eyebrow: string;
    title: string;
    sub: string;
    back: string;
  };
  toggle: {
    enNotAvailable: string;
  };
};

const ja: Dict = {
  nav: { about: "About", works: "Works", services: "Services", contact: "Contact" },
  hero: {
    eyebrow: "/ hayaweb — 鈴木 颯 / Hayate Suzuki",
    line1: "現場業務に強い、",
    line2: "Web・アプリ開発。",
    sub: "建設業の紙・Excel・PDF業務を、Webシステム / iPadアプリ / Excel自動化 / AI活用で効率化。要件定義から運用まで、現場で本当に使える仕組みを、一人で形にします。",
    en1: "Field-first engineering.",
    en2: "Web / iPad / Excel / AI.",
    cta: "案件のご相談はこちら",
    scroll: "Scroll",
  },
  badge: {
    open: "Available",
    limited: "Limited slots",
    closed: "Currently engaged",
    window: "2026 Q3 – Q4",
  },
  pillars: {
    eyebrow: "[ 03 / Pillars ]",
    title: "現場を、\nちゃんと読む。",
    sub: "Field-first × Cross-stack × Iterative — three principles that shape every build.",
    items: [
      {
        no: "01",
        title: "Field-first",
        jp: "紙・Excel・PDFの現実を、まず読む。",
        desc: "建設業の業務フローを理解した上で設計します。仕様書だけでは見えない「現場で本当に困ること」から、逆算して仕組みを組みます。",
      },
      {
        no: "02",
        title: "Cross-stack",
        jp: "Web / iPad / Excel / AI。境界を越えて。",
        desc: "PHP・MySQLのWebアプリ、Swift・PDFKitのiPadアプリ、VBA・関数のExcel改善、生成AIによる業務効率化。手段は選びません。",
      },
      {
        no: "03",
        title: "Iterative",
        jp: "小さく作って、運用しながら磨く。",
        desc: "いきなり大規模化はしません。最小の改善から始め、現場の反応を見ながら育てていく進め方を重視しています。",
      },
    ],
  },
  visitor: {
    eyebrow: "[ → / Start here ]",
    title: "初めての方は、ここから。",
    sideNote: "Pick a path —\nwe'll guide you from there.",
    segments: [
      {
        no: "01",
        tag: "FOR CONSTRUCTION & SMB",
        title: "業務を改善したい方",
        desc: "建設業・中小企業の業務改善が中心です。Webシステム/iPadアプリ/Excel自動化/AI活用の6領域と料金レンジを Services にまとめています。",
        cta1: { label: "Services を見る", href: "/services" },
        cta2: { label: "ご相談", href: "/contact" },
      },
      {
        no: "02",
        tag: "FOR DECISION MAKERS",
        title: "私のことを知りたい方",
        desc: "建設業務に強いフルスタックエンジニアとしての経歴、価値観、案件のケーススタディ。判断材料はここに集めています。",
        cta1: { label: "About を読む", href: "/about" },
        cta2: { label: "Works", href: "/works" },
      },
      {
        no: "03",
        tag: "FOR ENGINEERS",
        title: "技術に興味がある方",
        desc: "技術記事、シェーダー実験、このサイトの作り方など、エンジニア向けのコンテンツがあります。",
        cta1: { label: "Journal", href: "/journal" },
        cta2: { label: "Playground", href: "/playground" },
      },
    ],
  },
  voices: {
    eyebrow: "[ 05 / Voices ]",
    title: "現場からの、声。",
    sideNote: "Voices from the field.",
    intro: "案件で頂いた声を、守秘配慮の上で、許可を得たものから順次掲載していきます。",
    emptyLabel: "/ Coming soon",
    emptyText: "公開可能な推薦文を、現在まとめています。掲載までしばらくお待ちください。",
    items: [],
  },
  manifesto: {
    eyebrow: "[ 06 / Manifesto ]",
    text: "「紙・Excel・PDFの業務を、使いやすいWebシステムへ。」",
    sub: " ── 現場で本当に動く仕組みを、要件整理から運用改善まで一人で形にします。",
    aboutCta: "About を読む",
    worksCta: "Worksを見る",
  },
  footer: {
    studio: "Studio",
    work: "Work",
    engineering: "Engineering",
    site: "Site",
    connect: "Connect",
    description:
      "建設業務に強い、フルスタック。Webシステム / iPadアプリ / Excel自動化 / AI活用で、現場で使える仕組みを一人で形にします。",
    location: "Tokyo, JP — Designed & built in-house.",
    copyright: "© 2026 hayaweb. All rights reserved.",
  },
  langBanner: {
    text: "以下のセクションは日本語のみです。Sections below are Japanese-only.",
  },
  about: {
    eyebrow: "[ 01 / About ]",
    role: "Role",
    base: "Base",
    mode: "Mode",
    storyEyebrow: "[ 02 / Story ]",
    storyTitle: "なぜこの仕事をしているのか。\n3章で語ります。",
    storyJaOnly: "本文は日本語のみで公開しています。",
    timelineEyebrow: "[ 03 / Timeline ]",
    timelineTitle: "建設・医療・自社開発を、\n横断してきました。",
    skillsEyebrow: "[ 04 / Skills ]",
    skillsTitle: "技術は手段。\n現場に合わせて、横断する。",
    skillsGroups: [
      { label: "Backend / Web", items: ["PHP", "Laravel", "CodeIgniter 4", "Node.js"] },
      {
        label: "Frontend",
        items: ["React", "Next.js", "TypeScript", "JavaScript", "Inertia.js", "Tailwind CSS"],
      },
      { label: "Database", items: ["MySQL", "Access"] },
      { label: "Mobile / Native", items: ["Swift", "SwiftUI", "PDFKit", "iPadOS / iOS"] },
      { label: "Office Automation", items: ["VBA", "Excel 関数", "GAS"] },
      {
        label: "AI / Tools",
        items: ["ChatGPT", "Claude / Claude Code", "Cursor", "GitHub Copilot", "Git / GitHub"],
      },
      {
        label: "Beyond Code",
        items: [
          "要件定義",
          "プロジェクトマネジメント",
          "UI設計",
          "業務改善設計",
          "運用設計・手順書整備",
          "建設業務理解",
        ],
      },
    ],
    stanceEyebrow: "[ 05 / Stance ]",
    stanceTitle: "やること、やらないこと。\n先に書いておきます。",
    stanceWill: "✓ Will do",
    stanceWont: "✗ Won't do",
    stanceWillItems: [
      "建設業・中小企業の業務改善（紙・Excel・PDF運用のシステム化）",
      "図面・写真台帳・日報・備品管理など現場特化のWeb/iPadアプリ開発",
      "要件が曖昧な状態からの伴走と、PM 兼任での開発",
      "小さく作って運用しながら育てる、段階的な改善",
      "生成AIを開発工程に組み込む効率化の設計と実装",
    ],
    stanceWontItems: [
      "SES常駐 / 出社必須の働き方",
      "成果より商流の都合が優先される現場",
      "夜間・休日の常時待機を前提とした契約",
      "短期間での人月数合わせ要員",
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "話を聞いてみたい、と思っていただけたら。",
    ctaContact: "案件のご相談はこちら",
    ctaWorks: "Worksも見る",
  },
  works: {
    eyebrow: "[ 02 / Works ]",
    title: "Works",
    casesLabel: "Cases",
    sub: "建設業向けの業務統合システム、現場用iPadアプリ (FAR-Pad)、大手医療系プラットフォーム、社内Webツール、Excel業務改善。紙とExcelで動いていた現場の業務を、使える形に変えてきました。守秘の範囲内で、要点を整理したケーススタディを掲載しています。",
    sideNote: "Selected work,\nwritten end-to-end.",
    readCase: "Read case",
  },
  services: {
    eyebrow: "[ 03 / Services ]",
    title: "Services",
    sub: "建設業務に強いフルスタックとして、6つの提供領域があります。関わり方は、業務委託・請負・スポット相談の3パターン。事業フェーズや課題の輪郭に合わせて、最適な形を一緒に決めましょう。",
    pickShape: "6 offerings × 3 shapes.\nPick what fits.",
    threeWays: "6 offerings · 3 engagement shapes",
    offeringsEyebrow: "[ Offerings ]",
    offeringsTitle: "6つの提供領域。",
    offeringsSub:
      "建設業務の理解 × Web・iPad・Excel・AI の横断対応。案件に合った領域から、組み合わせて提案します。",
    offerings: [
      {
        no: "01",
        label: "Web System",
        jp: "業務Webシステム開発",
        desc: "PHP / Laravel / MySQL を中心に、業務Webアプリを開発します。ログイン、管理画面、データ登録、検索、集計、ファイルアップロード。中小企業の業務改善に必要な機能を、運用に乗る形で。",
        tags: ["PHP", "Laravel", "CodeIgniter 4", "MySQL"],
      },
      {
        no: "02",
        label: "Construction DX",
        jp: "建設業務 DX",
        desc: "建設業の図面・写真台帳・作業日報・備品管理・Excel台帳を、現場に合わせてデジタル化します。紙とExcel運用の流れを理解した上で、無理なく置き換える設計を。",
        tags: ["業務理解", "段階導入", "運用設計", "ペーパーレス"],
      },
      {
        no: "03",
        label: "iPad / iOS",
        jp: "iPadアプリ開発",
        desc: "Swift / SwiftUI / PDFKit でPDF図面アプリ、現場入力アプリを開発します。マーク配置・範囲集計・オフライン対応・複数端末同期など、現場利用前提の設計まで。",
        tags: ["Swift", "SwiftUI", "PDFKit", "オフライン同期"],
      },
      {
        no: "04",
        label: "Excel / VBA",
        jp: "Excel・VBA 自動化",
        desc: "既存のExcel業務を活かしながら、VBA・関数・シート設計で入力・集計・表示切替・帳票作成を自動化します。いきなり大規模化せず、現場が使い慣れた道具を改善する形でも。",
        tags: ["VBA", "Excel 関数", "GAS", "帳票自動化"],
      },
      {
        no: "05",
        label: "Web Production",
        jp: "Webサイト・LP制作",
        desc: "コーポレートサイト、サービスLP、ポートフォリオ。問い合わせフォーム、管理画面、データベース連携まで含めて、運用に必要な機能を一通り対応します。",
        tags: ["HTML / CSS", "JavaScript", "Next.js", "問い合わせ導線"],
      },
      {
        no: "06",
        label: "AI Integration",
        jp: "AI 活用支援",
        desc: "ChatGPT / Claude / Cursor / GitHub Copilot を開発・業務工程に組み込み、設計・実装・レビュー・ドキュメント化を効率化。単なる文章生成ではなく、業務改善ツールとして。",
        tags: ["生成AI", "プロンプト設計", "業務効率化"],
      },
    ],
    menuEyebrow: "[ Engagement Shapes ]",
    menuTitle: "関わり方は、3つ。",
    menu: [
      {
        no: "01",
        label: "Engagement",
        jp: "業務委託",
        headline: "月額で、開発の中核に。",
        desc: "事業の中核プロダクトに月額契約で深く関わります。要件が固まっていないフェーズの伴走、PM兼任の開発、長期的な品質改善まで。",
        bullets: [
          "稼働ベース、月160h前後の柔軟な調整",
          "PM・要件定義・設計・実装・運用まで一気通貫",
          "週次の同期、Slack/Discord常駐",
        ],
        price: "月 ¥500,000〜",
        pricingNote: "稼働時間と関わり方の深さで調整",
      },
      {
        no: "02",
        label: "Project",
        jp: "請負",
        headline: "スコープを切って、リリースまで。",
        desc: "やりたいことが明確な案件を、スコープ確定で一括お見積り。要件定義からリリースまで責任を持って完走します。",
        bullets: [
          "要件定義 → 設計 → 実装 → 検証 → リリース",
          "進捗は週次でレポート",
          "リリース後30日間の小修正は契約に含む",
        ],
        price: "規模により個別見積",
        pricingNote: "小規模 ¥800,000 〜 / 中規模 ¥3,000,000 〜",
      },
      {
        no: "03",
        label: "Spot",
        jp: "スポット相談",
        headline: "技術判断の、壁打ち相手に。",
        desc: "既存プロダクトのアーキテクチャレビュー、技術選定の相談、難所のスポット支援。短時間で論点を整理し、次の一手を一緒に決めます。",
        bullets: [
          "オンライン 60〜90分のセッション",
          "事前資料拝見＋当日議論＋翌営業日メモ提出",
          "継続が必要なら業務委託へ移行可",
        ],
        price: "1セッション ¥80,000〜",
        pricingNote: "事前ヒアリング込み・議事録納品付き",
      },
    ],
    priceLabel: "Price",
    processEyebrow: "[ Process ]",
    processTitle: "お問い合わせから運用まで、6ステップで進めます。",
    processSub: "6 steps from inquiry to operations.",
    processSteps: [
      {
        no: "01",
        title: "お問い合わせ",
        desc: "Contactフォームまたは直接メールで、案件の概要をお知らせください。",
        span: "即日 〜 1営業日",
      },
      {
        no: "02",
        title: "一次ヒアリング",
        desc: "オンラインで30〜60分。背景、目的、現状の課題、希望スケジュールを伺います。",
        span: "1週間以内",
      },
      {
        no: "03",
        title: "ご提案・お見積もり",
        desc: "関わり方（業務委託 / 請負 / スポット）の提案と概算見積をお出しします。",
        span: "ヒアリングから 約1週間",
      },
      {
        no: "04",
        title: "ご契約・キックオフ",
        desc: "業務委託基本契約・NDA等を締結。キックオフでスコープと進め方を確定します。",
        span: "ご決定から 1〜2週間",
      },
      {
        no: "05",
        title: "開発・運用",
        desc: "週次同期＋日次でのSlack/Discordコミュニケーション。意思決定の根拠は必ず文書化。",
        span: "案件期間",
      },
      {
        no: "06",
        title: "振り返り・継続判断",
        desc: "節目で振り返りを実施。継続/卒業を、双方フラットに判断します。",
        span: "節目ごと",
      },
    ],
    pricingEyebrow: "[ Pricing Notes ]",
    pricingTitle: "料金は、レンジで明示します。",
    pricingIncludes: "/ 含むもの",
    pricingExtra: "/ 別途お見積もり",
    pricingIncludesItems: [
      "要件定義 / 仕様策定 / 設計",
      "実装 / テスト / レビュー対応",
      "進捗報告 / 議事録 / ドキュメント整備",
      "リリース対応 / 軽微な運用補助",
    ],
    pricingExtraItems: [
      "デザイン制作（外部デザイナー手配可）",
      "大規模な負荷試験 / セキュリティ監査",
      "24時間オンコール待機",
      "出張・現地常駐（原則お受けしていません）",
    ],
    pricingNote:
      "上記の金額はすべて税別表記です。実際のお見積もりは案件の範囲・期間・体制によって変動します。まずはお気軽にご相談ください。",
    faqEyebrow: "[ FAQ ]",
    faqTitle: "よくいただくご質問。",
    faqs: [
      {
        q: "建設業や中小企業の業務改善は得意ですか？",
        a: "はい、中核領域です。建設業の図面・写真台帳・作業日報・備品管理・Excel台帳など、現場業務に直結する案件の経験があります。業務フローのヒアリングから設計・実装・運用定着まで一貫対応します。",
      },
      {
        q: "Excelの改善だけ依頼することもできますか？",
        a: "可能です。いきなり大規模化はせず、まず使い慣れたExcelの整理・自動化から始める進め方を推奨しています。スポット相談（¥80,000〜）から入っていただくのが多いです。",
      },
      {
        q: "iPad アプリだけの相談も可能ですか？",
        a: "可能です。Swift / SwiftUI / PDFKit でのPDF図面アプリ、現場入力アプリの開発実績があります。サーバー側（PHP / MySQL）と組み合わせる場合も、合わせて対応できます。",
      },
      {
        q: "現在、新規案件は受けていますか？",
        a: "はい、月-土の稼働で受付中です。状況により着手時期はご相談ください。",
      },
      {
        q: "デザインも依頼できますか？",
        a: "UI設計・簡易なビジュアルデザインは私が担当できます。ブランド制作やイラストなどの専門領域は、信頼できる外部パートナーと連携して対応します。",
      },
      {
        q: "請負と業務委託、どちらが向いていますか？",
        a: "スコープと納期が明確な単発案件は請負、長期で事業に深く入り込む形は業務委託が向いています。判断つかなければ一次ヒアリングで一緒に整理します。",
      },
      {
        q: "出社や現地常駐は可能ですか？",
        a: "原則フルリモートでの稼働を前提としています。キックオフや要所での対面会議は柔軟に調整可能です。",
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "現場の課題を、\n一度お聞かせください。",
    ctaContact: "案件のご相談はこちら",
    ctaWorks: "Worksも見る",
  },
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: "案件のご相談、技術的な壁打ち、お見積もりのご依頼など、お気軽にお寄せください。内容を拝見した上で、平日2営業日以内に初動の返信をいたします。",
    replyWithin: "Reply within 2 biz days",
    tellMe: "Tell me what you're\ntrying to build.",
    inquiryFormLabel: "/ Inquiry form",
    inquiryFormTitle: "ご相談フォーム",
    directLabel: "/ Direct",
    directTitle: "直接連絡",
    emailNote: "フォームと同じ宛先です。",
    xNote: "カジュアルな初回接触はこちら。",
    responseTimeLabel: "/ Response time",
    responseTime:
      "平日2営業日以内に初動の返信をいたします。土日祝・年末年始の返信は翌営業日となります。",
    form: {
      name: "お名前",
      email: "メールアドレス",
      company: "会社 / 組織名",
      typeLabel: "相談カテゴリ",
      message: "ご相談内容",
      messagePlaceholder: "背景・課題・実現したいこと、ご自由にお書きください。",
      budget: "想定予算",
      budgetPlaceholder: "例: 月¥800,000以内、合計 ¥3,000,000 など",
      schedule: "想定スケジュール",
      schedulePlaceholder: "例: 2026年8月着手、3ヶ月程度",
      source: "どこで知りましたか？",
      required: "[required]",
      optional: "[optional]",
      select: "選択してください",
      submit: "送信する",
      submitting: "送信中...",
      submitHint:
        "※ 送信内容は zod によるスキーマで検証されます。受付後、平日2営業日以内に必ず初動の返信をいたします。",
      errorBanner:
        "送信に問題が発生しました。直接 h.suzuki.works77@gmail.com までご連絡いただけると確実です。",
      successLabel: "/ Sent",
      successTitle: "お問い合わせを受け付けました。\nありがとうございます。",
      successDesc:
        "平日2営業日以内に、必ず初動の返信をいたします。すぐに状況を共有したい場合は、h.suzuki.works77@gmail.com まで直接お送りいただいても大丈夫です。",
      inquiryTypes: [
        { value: "engagement", label: "業務委託 (月額)" },
        { value: "project", label: "請負 (一括)" },
        { value: "spot", label: "スポット相談" },
        { value: "other", label: "その他 / まだ決まっていない" },
      ],
      sources: [
        { value: "search", label: "検索エンジン" },
        { value: "sns", label: "SNS (X 等)" },
        { value: "referral", label: "知人からの紹介" },
        { value: "other", label: "その他" },
      ],
    },
  },
  colophon: {
    eyebrow: "[ — / Colophon ]",
    sideNote: "How this site was built",
    title: "Colophon",
    sub: "hayaweb.jp は、一切のテンプレートやノーコードを使わず、ゼロから設計・実装しました。このページでは、使用した技術と、それを選んだ理由を、隠さず書きます。",
    stackEyebrow: "[ Stack ]",
    stackTitle: "技術スタックと、その選定理由。",
    principlesEyebrow: "[ Principles ]",
    principlesTitle: "設計の指針。",
    principles: [
      {
        no: "01",
        title: "Speed is design",
        desc: "First paint まで体感ゼロ秒に近づける。重い画像は WebP、フォントは display: swap、JS は最小限。",
      },
      {
        no: "02",
        title: "Motion with restraint",
        desc: "派手な演出ではなく、視線誘導のための最小限のアニメーション。reduced-motion でゼロに。",
      },
      {
        no: "03",
        title: "Typography first",
        desc: "情報設計はタイポグラフィで完結する。装飾は最小、規律は最大。",
      },
      {
        no: "04",
        title: "Keyboard-first",
        desc: "⌘K / Tab / Esc。マウスを離さずに全機能にアクセスできる。",
      },
      {
        no: "05",
        title: "Documented decisions",
        desc: "なぜこの実装を選んだかを書き残す。このページ自体がその実践。",
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "このサイトの作り方が、\nそのまま僕の仕事です。",
    ctaContact: "案件のご相談はこちら",
    ctaAbout: "Aboutを読む",
  },
  now: {
    eyebrow: "[ — / Now ]",
    title: "Now",
    updatedLabel: "Updated",
    sub: "このページは「今、何をしているか」だけを書きます。ポートフォリオの「過去」でも、ロードマップの「未来」でもなく、正味の現在地。now page の文化に倣っています。",
    sections: [
      {
        no: "01",
        label: "Working on",
        jp: "いま動かしているもの",
        items: [
          "看護系プロダクトのフロントエンド改修 (PHP/Laravel + React + Inertia.js)",
          "自社の業務改善ツールの内製化・運用設計",
          "hayaweb.jp の本ドメイン移行と Stage 2 (Resend連携) 準備",
        ],
      },
      {
        no: "02",
        label: "Reading & learning",
        jp: "学んでいるもの",
        items: [
          "React Server Components の実戦的なキャッシュ戦略",
          "Cache Components の本格採用判断 (Next.js 16+)",
          "View Transitions API の cross-document 対応事例",
          "建築・建設業の業務フローの言語化 (案件の知見集約)",
        ],
      },
      {
        no: "03",
        label: "Thinking about",
        jp: "考えていること",
        items: [
          "個人事業の延長としての小規模法人化のタイミング設計",
          "受託と自社プロダクトの稼働比率の最適点",
          "クライアントとの長期伴走モデルの作り方",
        ],
      },
      {
        no: "04",
        label: "Not doing",
        jp: "やめていること",
        items: [
          "SES常駐の追加受注",
          "夜間オンコール待機が前提の契約",
          "やり取りが Slack のスレッドだけで完結しない案件",
        ],
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "タイミングが合うご相談は、\nいつでも歓迎です。",
    ctaContact: "案件のご相談はこちら",
    ctaUses: "Usesも見る",
  },
  uses: {
    eyebrow: "[ — / Uses ]",
    sideNote: "What I work with",
    title: "Uses",
    sub: "開発に使っているハードウェア、エディタ、ツール、サービスを列挙しました。道具の選択にはその人の癖が出るので、開発文化を知る材料として公開しています。",
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "道具の話は、好きですか。\nセットアップ相談も承ります。",
    ctaContact: "話を聞いてみる",
    ctaNow: "Nowを読む",
    groupLabels: {
      Hardware: "ハードウェア",
      "Editor / IDE": "エディタ",
      "Terminal & Shell": "ターミナル",
      "Design / Spec": "デザイン / 仕様策定",
      "Project / Comms": "プロジェクト管理 / コミュニケーション",
      "DevOps / Infra": "DevOps / インフラ",
      "Languages & Frameworks": "言語 / フレームワーク (日常使用)",
      Browser: "ブラウザ",
    },
  },
  ask: {
    eyebrow: "[ — / Ask ]",
    sideNote: "Static knowledge base",
    title: "Ask hayaweb",
    sub: "hayaweb についての質問に、用意した知識ベースから答えるチャット。外部 AI を呼んでいるわけではなく、キーワード一致で意図分類し、対応する応答テンプレートを返しています。判断に迷う質問は Contact から直接お送りください。",
  },
  playground: {
    eyebrow: "[ — / Playground ]",
    sideNote: "Interactive WebGL",
    title: "Playground",
    sub: "ヒーローシェーダーのパラメータを直接いじって遊べる場所。Simplex Noise + fBm の流体表現に、オクターブ数・周波数・速度・色相・コントラストの5パラメータを露出させています。",
  },
  lab: {
    eyebrow: "[ Lab / Particles ]",
    sideNote: "Three.js · R3F · GLSL",
    title: "Particle Field",
    sub: "6000 個の粒子を点群でレンダリングし、頂点シェーダーで軌道計算、フラグメントシェーダーで深度フェード。マウス位置を3D空間に投影して、近づくと粒子が散る挙動を実装しています。",
  },
  pressKit: {
    eyebrow: "[ — / Press Kit ]",
    sideNote: "Logos, portrait, bio.",
    title: "Press Kit",
    sub: "媒体掲載・登壇紹介・寄稿時にお使いいただける素材を、ここに集約しています。自由にダウンロードしてご利用ください。ライセンスはCC BY 4.0（出典: hayaweb / Hayate Suzuki）です。",
    bioEyebrow: "[ Bio ]",
    bioTitle: "プロフィール文（コピペ用）。",
    bioShortLabel: "/ 短め (約100字)",
    bioStandardLabel: "/ 標準 (約260字)",
    bioShort:
      "鈴木 颯（Hayate Suzuki）。建設業務に強いフルスタックエンジニア。Webシステム / iPadアプリ / Excel自動化 / AI活用を横断し、現場で本当に使える仕組みを設計・実装している。屋号は hayaweb。",
    bioStandard:
      "鈴木 颯（Hayate Suzuki）。エンジニア歴5年。建設業向けの業務統合システム、現場用iPadアプリ FAR-Pad、大手医療系プラットフォームなど、要件定義から運用までを一人で完結する案件を中心に活動。PHP / Laravel / React / Next.js / Swift / SwiftUI / PDFKit / VBA を使い分け、紙・Excel・PDFで動いている現場の業務を、無理なく使える形に置き換えることを得意とする。屋号は hayaweb（ハヤテ由来）。",
    assetsEyebrow: "[ Assets ]",
    assetsTitle: "ロゴ・ポートレート。",
    assets: [
      {
        label: "Portrait (Web 用)",
        desc: "鈴木 颯 / Hayate Suzuki — Web掲載向けポートレート (WebP)。",
        href: "/portrait.webp",
        ext: "WEBP",
        size: "1.3 MB",
      },
      {
        label: "Wordmark (現状: テキスト)",
        desc: "正式ロゴマーク制作中。現状はサイトトップ表記をスクリーンショットでお使いください。",
        href: "/",
        ext: "TBD",
      },
    ],
    factsEyebrow: "[ Fast Facts ]",
    factsTitle: "ファクトシート。",
    facts: [
      { label: "Name", value: "鈴木 颯 / Hayate Suzuki" },
      { label: "Brand", value: "hayaweb" },
      { label: "Base", value: "Tokyo, JP — full remote" },
      { label: "Engineering since", value: "2020" },
      { label: "Solo practice", value: "2024 — present" },
      { label: "Email", value: "h.suzuki.works77@gmail.com" },
      { label: "X (Twitter)", value: "@hayatedonda" },
      { label: "Site", value: "hayaweb.jp" },
    ],
    contactNote: "取材・登壇依頼・寄稿のご相談は h.suzuki.works77@gmail.com まで。",
  },
  offline: {
    eyebrow: "[ — / Offline ]",
    title: "Offline.",
    sub: "現在オフラインのようです。接続が回復したら、再度お試しください。一度開いたページはキャッシュから表示できる場合があります。",
    back: "トップに戻る",
  },
  toggle: {
    enNotAvailable: "EN not available for this page",
  },
};

const en: Dict = {
  nav: { about: "About", works: "Works", services: "Services", contact: "Contact" },
  hero: {
    eyebrow: "/ hayaweb — Hayate Suzuki",
    line1: "Field-first",
    line2: "engineering.",
    sub: "Replacing the paper, Excel and PDF workflows of the construction industry with web systems, iPad apps, Excel automation and AI — discovery to operations, delivered solo.",
    en1: "現場業務に強い、",
    en2: "Web・アプリ開発。",
    cta: "Start a conversation",
    scroll: "Scroll",
  },
  badge: {
    open: "Available",
    limited: "Limited slots",
    closed: "Currently engaged",
    window: "2026 Q3 – Q4",
  },
  pillars: {
    eyebrow: "[ 03 / Pillars ]",
    title: "Read the field,\nthen build.",
    sub: "Field-first × Cross-stack × Iterative — three principles that shape every build.",
    items: [
      {
        no: "01",
        title: "Field-first",
        jp: "Read paper, Excel, and PDF reality first.",
        desc: "Design starts from understanding how the work actually happens. The things that hurt on site are rarely in the spec — they're where I begin.",
      },
      {
        no: "02",
        title: "Cross-stack",
        jp: "Web / iPad / Excel / AI — across boundaries.",
        desc: "PHP·MySQL for web apps, Swift·PDFKit for iPad apps, VBA·formulas for Excel improvement, generative AI for efficiency. The tool is whichever the work demands.",
      },
      {
        no: "03",
        title: "Iterative",
        jp: "Ship small. Improve while it's running.",
        desc: "No big-bang rollouts. Start from the smallest useful improvement and grow it based on how the field actually responds.",
      },
    ],
  },
  visitor: {
    eyebrow: "[ → / Start here ]",
    title: "Not sure where\nto start?",
    sideNote: "Pick a path —\nwe'll guide you from there.",
    segments: [
      {
        no: "01",
        tag: "FOR CONSTRUCTION & SMB",
        title: "Improve your operations",
        desc: "Six offerings around construction-industry and SMB process improvement: web systems, iPad apps, Excel automation, AI integration. Pricing on the Services page.",
        cta1: { label: "See Services", href: "/en/services" },
        cta2: { label: "Get in touch", href: "/en/contact" },
      },
      {
        no: "02",
        tag: "FOR DECISION MAKERS",
        title: "Want to know more",
        desc: "A full-stack engineer with deep construction-industry exposure. Background, values, and case studies — all the context you need to decide.",
        cta1: { label: "Read About", href: "/en/about" },
        cta2: { label: "Works", href: "/en/works" },
      },
      {
        no: "03",
        tag: "FOR ENGINEERS",
        title: "Tech-curious",
        desc: "Technical articles, shader experiments, the making of this site. Engineer-facing content (most articles are JP-only).",
        cta1: { label: "Journal (JP)", href: "/journal" },
        cta2: { label: "Playground", href: "/en/playground" },
      },
    ],
  },
  voices: {
    eyebrow: "[ 05 / Voices ]",
    title: "Voices from the field.",
    sideNote: "From clients and colleagues.",
    intro:
      "Voices from past engagements will be published here, with permission and under NDA where required.",
    emptyLabel: "/ Coming soon",
    emptyText: "Selected testimonials are being prepared for publication.",
    items: [],
  },
  manifesto: {
    eyebrow: "[ 06 / Manifesto ]",
    text: "“From paper, Excel and PDF workflows — to systems that actually get used.”",
    sub: " — Discovery to operations, delivered solo for the people on the ground.",
    aboutCta: "Read About",
    worksCta: "See Works",
  },
  footer: {
    studio: "Studio",
    work: "Work",
    engineering: "Engineering",
    site: "Site",
    connect: "Connect",
    description:
      "Field-first, full-stack. Web systems, iPad apps, Excel automation, and AI — solo, end to end, for the people on the ground.",
    location: "Tokyo, JP — Designed & built in-house.",
    copyright: "© 2026 hayaweb. All rights reserved.",
  },
  langBanner: {
    text: "Sections below are Japanese-only. 以下は日本語のみです。",
  },
  about: {
    eyebrow: "[ 01 / About ]",
    role: "Role",
    base: "Base",
    mode: "Mode",
    storyEyebrow: "[ 02 / Story ]",
    storyTitle: "Why I do this work.\nIn three chapters.",
    storyJaOnly: "The full essay is published in Japanese only.",
    timelineEyebrow: "[ 03 / Timeline ]",
    timelineTitle: "Across construction,\nmedical, and in-house product.",
    skillsEyebrow: "[ 04 / Skills ]",
    skillsTitle: "Tech is a means.\nMatched to the field.",
    skillsGroups: [
      { label: "Backend / Web", items: ["PHP", "Laravel", "CodeIgniter 4", "Node.js"] },
      {
        label: "Frontend",
        items: ["React", "Next.js", "TypeScript", "JavaScript", "Inertia.js", "Tailwind CSS"],
      },
      { label: "Database", items: ["MySQL", "Access"] },
      { label: "Mobile / Native", items: ["Swift", "SwiftUI", "PDFKit", "iPadOS / iOS"] },
      { label: "Office Automation", items: ["VBA", "Excel formulas", "GAS"] },
      {
        label: "AI / Tools",
        items: ["ChatGPT", "Claude / Claude Code", "Cursor", "GitHub Copilot", "Git / GitHub"],
      },
      {
        label: "Beyond Code",
        items: [
          "Requirements",
          "Project Management",
          "UI Design",
          "Process Improvement",
          "Operations & Runbooks",
          "Construction-industry literacy",
        ],
      },
    ],
    stanceEyebrow: "[ 05 / Stance ]",
    stanceTitle: "What I do, and what I don't.\nStated upfront.",
    stanceWill: "✓ Will do",
    stanceWont: "✗ Won't do",
    stanceWillItems: [
      "Construction-industry and SMB process improvement (paper / Excel / PDF → systems)",
      "Field-specific web & iPad apps for drawings, photo records, daily reports, inventory",
      "Walking from fuzzy requirements, PM + engineering as one role",
      "Small first, then grow it while it's running",
      "Embedding generative AI into design, build, review, and documentation flows",
    ],
    stanceWontItems: [
      "On-site SES or mandatory in-person presence",
      "Projects where contract-flow trumps outcomes",
      "Contracts assuming 24/7 on-call availability",
      "Short-term staff augmentation by headcount",
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "If you'd like to talk, let's talk.",
    ctaContact: "Start a conversation",
    ctaWorks: "See Works",
  },
  works: {
    eyebrow: "[ 02 / Works ]",
    title: "Works",
    casesLabel: "Cases",
    sub: "Construction operations systems, a field iPad app (FAR-Pad), a major medical platform, internal web tools, and Excel automation. Paper and Excel workflows reshaped into tools that get used on the ground. Case studies cover what can be shared under NDA. Full case study details are in Japanese only.",
    sideNote: "Selected work,\nwritten end-to-end.",
    readCase: "Read case (JP)",
  },
  services: {
    eyebrow: "[ 03 / Services ]",
    title: "Services",
    sub: "Six offerings rooted in construction-industry literacy and a full-stack toolset. Three engagement shapes: monthly engagement, fixed-scope project, or one-off advisory. Let's pick what fits your stage.",
    pickShape: "6 offerings × 3 shapes.\nPick what fits.",
    threeWays: "6 offerings · 3 engagement shapes",
    offeringsEyebrow: "[ Offerings ]",
    offeringsTitle: "Six offerings.",
    offeringsSub:
      "Construction-industry literacy × cross-stack tooling. Combined and matched to what your project actually needs.",
    offerings: [
      {
        no: "01",
        label: "Web System",
        jp: "Business web systems",
        desc: "Web business apps with PHP / Laravel / MySQL: auth, admin, CRUD, search, aggregation, file uploads — everything an SMB needs to actually run on.",
        tags: ["PHP", "Laravel", "CodeIgniter 4", "MySQL"],
      },
      {
        no: "02",
        label: "Construction DX",
        jp: "Construction industry DX",
        desc: "Digitalizing drawings, photo records, daily reports, inventory, and Excel ledgers — with the realities of paper and Excel workflows fully understood first.",
        tags: ["Domain literacy", "Iterative rollout", "Ops design", "Paperless"],
      },
      {
        no: "03",
        label: "iPad / iOS",
        jp: "iPad app development",
        desc: "Swift / SwiftUI / PDFKit for PDF drawing apps and field-input apps: mark placement, area aggregation, offline support, multi-device sync — built for the field.",
        tags: ["Swift", "SwiftUI", "PDFKit", "Offline sync"],
      },
      {
        no: "04",
        label: "Excel / VBA",
        jp: "Excel · VBA automation",
        desc: "Automating data entry, aggregation, view toggling and report generation with VBA, formulas, and sheet design — without uprooting tools the field already knows.",
        tags: ["VBA", "Excel formulas", "GAS", "Report automation"],
      },
      {
        no: "05",
        label: "Web Production",
        jp: "Corporate sites & LPs",
        desc: "Corporate sites, service LPs, and portfolios — including inquiry forms, admin panels, and DB integration. The full cycle, not just the visible page.",
        tags: ["HTML / CSS", "JavaScript", "Next.js", "Inquiry funnels"],
      },
      {
        no: "06",
        label: "AI Integration",
        jp: "AI integration",
        desc: "ChatGPT / Claude / Cursor / GitHub Copilot embedded into design, build, review and documentation flows — as a practical work tool, not a writing toy.",
        tags: ["Generative AI", "Prompt design", "Operational efficiency"],
      },
    ],
    menuEyebrow: "[ Engagement Shapes ]",
    menuTitle: "Three engagement shapes.",
    menu: [
      {
        no: "01",
        label: "Engagement",
        jp: "Monthly retainer",
        headline: "Join the core, monthly.",
        desc: "Deep monthly engagement with your core product. Walking the early-stage discovery, PM-and-build hybrid, or long-term quality work.",
        bullets: [
          "Around 160h/month, flexibly adjusted",
          "Discovery → design → build → ops, all of it",
          "Weekly sync, daily Slack/Discord presence",
        ],
        price: "From ¥500,000 / month",
        pricingNote: "Adjusted by hours and depth of involvement",
      },
      {
        no: "02",
        label: "Project",
        jp: "Fixed scope",
        headline: "Scoped, all the way to launch.",
        desc: "Clear-scope projects, fixed-fee. Discovery through release with full delivery responsibility.",
        bullets: [
          "Discovery → design → build → QA → release",
          "Weekly progress reports",
          "30-day post-release minor fixes included",
        ],
        price: "Quoted per scope",
        pricingNote: "Small ¥800K+ / Mid ¥3M+ as rough guide",
      },
      {
        no: "03",
        label: "Spot",
        jp: "One-off advisory",
        headline: "Sparring partner for tech calls.",
        desc: "Architecture reviews, tech-selection consultations, focused help on hard problems. We surface the key questions and decide the next move together.",
        bullets: [
          "60–90 min online session",
          "Pre-session review + live discussion + next-day notes",
          "Convertible to engagement if continuation is needed",
        ],
        price: "From ¥80,000 / session",
        pricingNote: "Includes pre-session review and meeting notes",
      },
    ],
    priceLabel: "Price",
    processEyebrow: "[ Process ]",
    processTitle: "Six steps from inquiry to operations.",
    processSub: "From your first message to ongoing work.",
    processSteps: [
      {
        no: "01",
        title: "Inquiry",
        desc: "Reach out via the Contact form or direct email with a brief overview.",
        span: "Same day – 1 biz day",
      },
      {
        no: "02",
        title: "First call",
        desc: "30–60 min online. We cover background, goals, current issues, and target timeline.",
        span: "Within a week",
      },
      {
        no: "03",
        title: "Proposal & quote",
        desc: "Recommended format (engagement / project / spot) with a rough estimate.",
        span: "~1 week after the call",
      },
      {
        no: "04",
        title: "Contract & kickoff",
        desc: "Sign the master agreement and NDA. Kickoff confirms scope and approach.",
        span: "1–2 weeks after decision",
      },
      {
        no: "05",
        title: "Build & operate",
        desc: "Weekly sync + daily Slack/Discord. Decision rationale documented as we go.",
        span: "Throughout the engagement",
      },
      {
        no: "06",
        title: "Review & continue",
        desc: "Periodic retros. We mutually decide continuation or graceful close.",
        span: "At each milestone",
      },
    ],
    pricingEyebrow: "[ Pricing Notes ]",
    pricingTitle: "Pricing is stated as a range.",
    pricingIncludes: "/ Included",
    pricingExtra: "/ Quoted separately",
    pricingIncludesItems: [
      "Discovery / specification / design",
      "Implementation / testing / code review",
      "Status reports / meeting notes / documentation",
      "Release support / light operational handoff",
    ],
    pricingExtraItems: [
      "Visual design (external designer can be arranged)",
      "Large-scale load testing / security audit",
      "24/7 on-call standby",
      "On-site / travel-based work (generally declined)",
    ],
    pricingNote:
      "All prices are exclusive of tax. Actual quotes vary by scope, duration, and team setup. Please get in touch for a tailored estimate.",
    faqEyebrow: "[ FAQ ]",
    faqTitle: "Frequently asked.",
    faqs: [
      {
        q: "Strong on construction-industry / SMB process improvement?",
        a: "Yes — that's the core focus. Drawings, photo records, daily reports, inventory, Excel ledgers — hands-on experience from discovery and design through implementation and operational adoption.",
      },
      {
        q: "Can you take on Excel-only improvement?",
        a: "Yes. The recommended path is to start with cleanup and automation of tools the field already uses, rather than jumping to a big system. A spot consultation (from ¥80,000) is a common entry point.",
      },
      {
        q: "iPad app work as a standalone project?",
        a: "Yes. Track record with Swift / SwiftUI / PDFKit for PDF drawing apps and field-input apps. Server-side (PHP / MySQL) can be bundled in when needed.",
      },
      {
        q: "Are you currently accepting new projects?",
        a: "Yes — Mon–Sat availability. Start dates depend on current load.",
      },
      {
        q: "Can you handle design too?",
        a: "UI design and light visual work, yes. For brand work and illustration I partner with trusted specialists.",
      },
      {
        q: "Project or engagement — which suits us?",
        a: "Fixed scope and deadlines suit a project. Long-term, deeply embedded work suits an engagement. If you're unsure, we'll sort it out on the first call.",
      },
      {
        q: "Do you work on-site?",
        a: "Fully remote by default. Kickoffs and key meetings can be flexible in-person.",
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "Tell me about\nyour field's pain.",
    ctaContact: "Start a conversation",
    ctaWorks: "See Works",
  },
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: "Project inquiries, technical sparring, estimates — please reach out. I respond within 2 business days.",
    replyWithin: "Reply within 2 biz days",
    tellMe: "Tell me what you're\ntrying to build.",
    inquiryFormLabel: "/ Inquiry form",
    inquiryFormTitle: "Inquiry form",
    directLabel: "/ Direct",
    directTitle: "Direct contact",
    emailNote: "Same destination as the form.",
    xNote: "For casual first contact.",
    responseTimeLabel: "/ Response time",
    responseTime:
      "I respond within 2 business days. Weekend and holiday inquiries get a next-business-day reply.",
    form: {
      name: "Name",
      email: "Email",
      company: "Company / Organization",
      typeLabel: "Inquiry type",
      message: "Message",
      messagePlaceholder: "Background, problem, what you'd like to build — anything helps.",
      budget: "Estimated budget",
      budgetPlaceholder: "e.g., under ¥800,000/month, total ¥3M",
      schedule: "Estimated schedule",
      schedulePlaceholder: "e.g., starting Aug 2026, ~3 months",
      source: "How did you find me?",
      required: "[required]",
      optional: "[optional]",
      select: "Please select",
      submit: "Send",
      submitting: "Sending...",
      submitHint:
        "* Validation is zod-schema based. You'll get a first reply within 2 business days.",
      errorBanner:
        "Sending failed. If it persists, please email h.suzuki.works77@gmail.com directly.",
      successLabel: "/ Sent",
      successTitle: "Your message has been received.\nThank you.",
      successDesc:
        "You'll hear back within 2 business days. For anything urgent, h.suzuki.works77@gmail.com works too.",
      inquiryTypes: [
        { value: "engagement", label: "Engagement (monthly)" },
        { value: "project", label: "Project (fixed scope)" },
        { value: "spot", label: "Spot consulting" },
        { value: "other", label: "Other / undecided" },
      ],
      sources: [
        { value: "search", label: "Search engine" },
        { value: "sns", label: "Social media (X etc.)" },
        { value: "referral", label: "Referral" },
        { value: "other", label: "Other" },
      ],
    },
  },
  colophon: {
    eyebrow: "[ — / Colophon ]",
    sideNote: "How this site was built",
    title: "Colophon",
    sub: "hayaweb.jp was designed and built from scratch — no templates, no no-code. This page lists every technology used and the reasoning behind each choice. Nothing hidden.",
    stackEyebrow: "[ Stack ]",
    stackTitle: "Stack & why each choice was made.",
    principlesEyebrow: "[ Principles ]",
    principlesTitle: "Design principles.",
    principles: [
      {
        no: "01",
        title: "Speed is design",
        desc: "Push first paint toward effectively zero. WebP for heavy images, font-display: swap, JS kept minimal.",
      },
      {
        no: "02",
        title: "Motion with restraint",
        desc: "Animation serves attention, not decoration. Zero motion when reduced-motion is set.",
      },
      {
        no: "03",
        title: "Typography first",
        desc: "Information design lives in typography. Decoration minimal, discipline maximal.",
      },
      {
        no: "04",
        title: "Keyboard-first",
        desc: "⌘K / Tab / Esc. Every feature reachable without leaving the keyboard.",
      },
      {
        no: "05",
        title: "Documented decisions",
        desc: "Write down why each choice was made. This page is the practice itself.",
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "How this site is built\nis how I work.",
    ctaContact: "Start a conversation",
    ctaAbout: "Read About",
  },
  now: {
    eyebrow: "[ — / Now ]",
    title: "Now",
    updatedLabel: "Updated",
    sub: "This page only states what I'm doing right now. Not portfolio past, not roadmap future — just the present. Modeled after the now-page convention.",
    sections: [
      {
        no: "01",
        label: "Working on",
        jp: "Active projects",
        items: [
          "Frontend refactor on a nursing-care product (PHP/Laravel + React + Inertia.js)",
          "In-house process-improvement tooling and operations design",
          "hayaweb.jp custom-domain migration and Stage 2 (Resend integration)",
        ],
      },
      {
        no: "02",
        label: "Reading & learning",
        jp: "Currently studying",
        items: [
          "Practical caching strategies for React Server Components",
          "Adoption decisions for Cache Components (Next.js 16+)",
          "Cross-document use of View Transitions API",
          "Articulating construction-industry workflows (knowledge consolidation)",
        ],
      },
      {
        no: "03",
        label: "Thinking about",
        jp: "Open questions",
        items: [
          "When to incorporate, beyond sole proprietorship",
          "Optimal mix of client work and in-house product",
          "Long-term partnership models with clients",
        ],
      },
      {
        no: "04",
        label: "Not doing",
        jp: "Saying no to",
        items: [
          "Additional SES on-site contracts",
          "Contracts assuming nighttime on-call",
          "Projects that can't be discussed end-to-end via Slack",
        ],
      },
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "When the timing fits,\ninquiries are always welcome.",
    ctaContact: "Start a conversation",
    ctaUses: "See Uses",
  },
  uses: {
    eyebrow: "[ — / Uses ]",
    sideNote: "What I work with",
    title: "Uses",
    sub: "Hardware, editors, tools, and services I rely on for work. Tool choices reveal habits, so I publish this as a window into the engineering culture I bring.",
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "Love talking tools?\nSetup consults welcome too.",
    ctaContact: "Let's talk",
    ctaNow: "Read Now",
    groupLabels: {
      Hardware: "Hardware",
      "Editor / IDE": "Editor",
      "Terminal & Shell": "Terminal",
      "Design / Spec": "Design / Spec",
      "Project / Comms": "Project / Comms",
      "DevOps / Infra": "DevOps / Infra",
      "Languages & Frameworks": "Languages & Frameworks",
      Browser: "Browser",
    },
  },
  ask: {
    eyebrow: "[ — / Ask ]",
    sideNote: "Static knowledge base",
    title: "Ask hayaweb",
    sub: "A chat that answers from a prepared knowledge base. Not an LLM — keyword-matched intent classification with templated responses. For nuanced questions, please use Contact. (Current responses are Japanese-only.)",
  },
  playground: {
    eyebrow: "[ — / Playground ]",
    sideNote: "Interactive WebGL",
    title: "Playground",
    sub: "Play with the hero shader's parameters. Five exposed uniforms (octaves, frequency, speed, hue, contrast) drive a Simplex Noise + fBm fluid render.",
  },
  lab: {
    eyebrow: "[ Lab / Particles ]",
    sideNote: "Three.js · R3F · GLSL",
    title: "Particle Field",
    sub: "Six thousand particles rendered as points. The vertex shader computes orbits; the fragment shader fades by depth. The mouse position is projected into 3D space — particles scatter when the cursor gets close.",
  },
  pressKit: {
    eyebrow: "[ — / Press Kit ]",
    sideNote: "Logos, portrait, bio.",
    title: "Press Kit",
    sub: "Assets for media coverage, talks, and guest writing — gathered here for easy reuse. Free to download. Licensed CC BY 4.0 (credit: hayaweb / Hayate Suzuki).",
    bioEyebrow: "[ Bio ]",
    bioTitle: "Profile copy (ready to paste).",
    bioShortLabel: "/ Short (~25 words)",
    bioStandardLabel: "/ Standard (~70 words)",
    bioShort:
      "Hayate Suzuki — field-first full-stack engineer. Crossing web systems, iPad apps, Excel automation, and AI for the people on the ground. Practicing under the brand hayaweb.",
    bioStandard:
      "Hayate Suzuki — full-stack engineer with five years of experience. Focused on solo, end-to-end projects: construction-industry operations systems, the field iPad app FAR-Pad, and a major medical platform. Working across PHP / Laravel / React / Next.js / Swift / SwiftUI / PDFKit / VBA, the practice's strength lies in reshaping paper, Excel, and PDF workflows into tools that field teams actually keep using. Brand: hayaweb.",
    assetsEyebrow: "[ Assets ]",
    assetsTitle: "Logos & portrait.",
    assets: [
      {
        label: "Portrait (Web)",
        desc: "Hayate Suzuki — web-ready portrait (WebP).",
        href: "/portrait.webp",
        ext: "WEBP",
        size: "1.3 MB",
      },
      {
        label: "Wordmark (currently text-only)",
        desc: "A proper wordmark is in progress. For now, please screenshot the site header.",
        href: "/",
        ext: "TBD",
      },
    ],
    factsEyebrow: "[ Fast Facts ]",
    factsTitle: "Fact sheet.",
    facts: [
      { label: "Name", value: "Hayate Suzuki / 鈴木 颯" },
      { label: "Brand", value: "hayaweb" },
      { label: "Base", value: "Tokyo, JP — full remote" },
      { label: "Engineering since", value: "2020" },
      { label: "Solo practice", value: "2024 — present" },
      { label: "Email", value: "h.suzuki.works77@gmail.com" },
      { label: "X (Twitter)", value: "@hayatedonda" },
      { label: "Site", value: "hayaweb.jp" },
    ],
    contactNote:
      "For interviews, speaking, or guest writing — please email h.suzuki.works77@gmail.com.",
  },
  offline: {
    eyebrow: "[ — / Offline ]",
    title: "Offline.",
    sub: "You appear to be offline. Please try again when your connection recovers. Previously-viewed pages may load from cache.",
    back: "Back to top",
  },
  toggle: {
    enNotAvailable: "EN not available for this page",
  },
};

const dictionaries: Record<Locale, Dict> = { ja, en };

/**
 * Path-based locale detection.
 * URL is the source of truth, not localStorage.
 * Pages under /en/* → EN, everything else → JA.
 */
export function useLocale() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  return {
    locale,
    t: dictionaries[locale],
    mounted: true,
  };
}

/**
 * Returns a function that rewrites internal hrefs to the current locale,
 * so navigation from an /en page stays within /en (where a mirror exists).
 */
export function useLocalizedHref() {
  const locale = getLocaleFromPath(usePathname());
  return (href: string) => localizeHref(href, locale);
}
