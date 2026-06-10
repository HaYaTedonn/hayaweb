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
    line1: "どんな業種でも、",
    line2: "小さな困りごとから。",
    sub: "紙やExcelの手作業、ちょっとした自動化、Webサイトや業務アプリまで。業種も会社の規模も問いません。「こんなこと頼んでいいのかな」と迷うくらいの小さなことから、どうぞ気軽にご相談ください。",
    en1: "Web・アプリ・Excel・AI",
    en2: "業種も規模も、問いません。",
    cta: "まずは気軽に相談する",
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
    title: "まずは、\n話を聞くところから。",
    sub: "聞く・合わせる・小さく始める。大事にしているのは、この3つです。",
    items: [
      {
        no: "01",
        title: "まず、聞く",
        jp: "困りごとと、普段のやり方を。",
        desc: "業種も会社の規模も問いません。どんな仕事をしていて、何に時間を取られているのか。資料には書ききれない普段のやり方まで聞かせていただいてから、進め方を一緒に考えます。",
      },
      {
        no: "02",
        title: "手段は、選ばない",
        jp: "Web、アプリ、Excel、AI。",
        desc: "Webアプリも、iPadアプリも、Excelの自動化も、AIの活用も。流行りではなく、その困りごとに一番合う方法を選びます。「これでなければ」とは考えません。",
      },
      {
        no: "03",
        title: "小さく、始める",
        jp: "作って、使いながら直す。",
        desc: "いきなり大きくは作りません。一番困っているところから小さく始めて、実際に使っていただきながら手触りを確かめ、少しずつ育てていきます。",
      },
    ],
  },
  visitor: {
    eyebrow: "[ → / Start here ]",
    title: "初めての方は、ここから。",
    sideNote: "目的に近いところから、\nどうぞ。",
    segments: [
      {
        no: "01",
        tag: "依頼を考えている方",
        title: "何か頼みたい方",
        desc: "業種も規模も問いません。Excelのちょっとした自動化から、Webサイト、業務アプリまで。どんなことをお願いできて、いくらくらいかを Services にまとめています。小さな相談ほど歓迎です。",
        cta1: { label: "Services を見る", href: "/services" },
        cta2: { label: "ご相談", href: "/contact" },
      },
      {
        no: "02",
        tag: "人柄を知りたい方",
        title: "私のことを知りたい方",
        desc: "どんな人間が、どんな考えで仕事をしているのか。経歴や手がけてきた仕事の一例を、ここにまとめています。",
        cta1: { label: "About を読む", href: "/about" },
        cta2: { label: "Works", href: "/works" },
      },
      {
        no: "03",
        tag: "技術が気になる方",
        title: "技術に興味がある方",
        desc: "技術記事、シェーダーの実験、このサイトの作り方など、つくる側の話を置いています。",
        cta1: { label: "Journal", href: "/journal" },
        cta2: { label: "Playground", href: "/playground" },
      },
    ],
  },
  voices: {
    eyebrow: "[ 05 / Voices ]",
    title: "お客さまの、声。",
    sideNote: "お仕事をご一緒した方から。",
    intro: "ご一緒した方からいただいた声を、許可をいただいたものから少しずつ載せていきます。",
    emptyLabel: "/ Coming soon",
    emptyText: "今、掲載できる声をまとめています。もう少しだけお待ちください。",
    items: [],
  },
  manifesto: {
    eyebrow: "[ 06 / Manifesto ]",
    text: "「面倒な手作業を、ちょっと楽に。」",
    sub: " ── 業種も規模も問いません。小さな困りごとから、使い続けられる形まで、ひとりで責任を持ってつくります。",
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
      "業種も規模も問いません。Webサイト、業務アプリ、Excelの自動化、AIの活用まで。小さな困りごとから、ひとりで形にします。",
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
    timelineTitle: "建設、医療、自社開発。\n業種をまたいできました。",
    skillsEyebrow: "[ 04 / Skills ]",
    skillsTitle: "技術は、あくまで手段。\n相手に合わせて選びます。",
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
          "現場業務の理解",
        ],
      },
    ],
    stanceEyebrow: "[ 05 / Stance ]",
    stanceTitle: "やること、やらないこと。\n先に書いておきます。",
    stanceWill: "✓ Will do",
    stanceWont: "✗ Won't do",
    stanceWillItems: [
      "業種を問わない業務改善（紙・Excel運用のシステム化、ちょっとした自動化）",
      "Webサイト・業務アプリ・iPadアプリの開発（小さなものも歓迎します）",
      "やりたいことが固まりきっていない段階からの相談と、PMを兼ねた開発",
      "小さく作って、使いながら育てていく段階的な改善",
      "AIを開発や日々の業務に組み込む効率化の設計と実装",
    ],
    stanceWontItems: [
      "SES常駐 / 出社必須の働き方",
      "成果より商流の都合が優先される現場",
      "夜間・休日の常時待機を前提とした契約",
      "短期間での人月数合わせ要員",
    ],
    ctaEyebrow: "[ → / Next ]",
    ctaTitle: "話を聞いてみたい、と思っていただけたら。",
    ctaContact: "まずは気軽にご相談",
    ctaWorks: "Worksも見る",
  },
  works: {
    eyebrow: "[ 02 / Works ]",
    title: "Works",
    casesLabel: "Cases",
    sub: "これまで手がけた仕事の、一例です。業務統合システム、現場用のiPadアプリ (FAR-Pad)、医療系のプラットフォーム、社内のWebツール、Excelの改善まで。業種はさまざまで、紙やExcelで回していた作業を、使える形に変えてきました。守秘の範囲で、要点だけを整理しています。",
    sideNote: "これまでの仕事から、\nいくつか。",
    readCase: "Read case",
  },
  services: {
    eyebrow: "[ 03 / Services ]",
    title: "Services",
    sub: "できることは、大きく6つ。関わり方は、業務委託・請負・スポット相談の3つです。業種も会社の規模も問いません。「これ頼めるのかな」という小さなことから、合う形を一緒に決めましょう。",
    pickShape: "6つの領域 × 3つの関わり方。\n合うものを、どうぞ。",
    threeWays: "6つの領域 · 3つの関わり方",
    offeringsEyebrow: "[ Offerings ]",
    offeringsTitle: "できること、6つ。",
    offeringsSub:
      "Web・アプリ・Excel・AIまで、ひと通り。困りごとに合う領域から、組み合わせてご提案します。一つだけのご依頼でも大丈夫です。",
    offerings: [
      {
        no: "01",
        label: "Web System",
        jp: "業務Webシステム開発",
        desc: "PHP / Laravel / MySQL を中心に、業務用のWebアプリをつくります。ログイン、管理画面、データの登録・検索・集計、ファイルのやり取り。日々の仕事に必要な機能を、使い続けられる形で。",
        tags: ["PHP", "Laravel", "CodeIgniter 4", "MySQL"],
      },
      {
        no: "02",
        label: "Field DX",
        jp: "現場のデジタル化",
        desc: "台帳、日報、写真の管理、備品の管理など、紙やExcelで回している現場の作業をデジタルにします。建設に限らず、製造・物流・店舗・医療など、どんな現場でも。普段の流れを壊さず、無理なく置き換えます。",
        tags: ["業務理解", "段階導入", "運用設計", "ペーパーレス"],
      },
      {
        no: "03",
        label: "iPad / iOS",
        jp: "iPadアプリ開発",
        desc: "Swift / SwiftUI / PDFKit で、PDFを扱うアプリや現場で入力するアプリをつくります。書き込み、集計、オフライン対応、複数端末での同期など、実際に現場で使う前提の作り込みまで。",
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
        headline: "月ぎめで、開発の真ん中に。",
        desc: "事業の中心になるプロダクトに、月ぎめの契約で深く関わります。やりたいことが固まる前の段階から一緒に考え、PMを兼ねた開発や、長く続く品質の改善まで。",
        bullets: [
          "稼働ベース、月160h前後で柔軟に調整",
          "企画・要件定義・設計・実装・運用まで、ひと続きで",
          "週に一度の打ち合わせ、Slack/Discordで日々やり取り",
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
        q: "うちの業種でも相談できますか？",
        a: "もちろんです。これまで建設・医療・自社開発などに関わってきましたが、業種は問いません。台帳・日報・写真の管理、Excelの作業など、紙やExcelで回している仕事であれば、まず普段のやり方を伺うところから一緒に整理します。",
      },
      {
        q: "Excelの改善だけ頼むこともできますか？",
        a: "できます。むしろ歓迎です。いきなり大きくはせず、まず使い慣れたExcelの整理や自動化から始めるのがおすすめです。スポット相談（¥80,000〜）から入られる方が多いです。",
      },
      {
        q: "iPadアプリだけの相談も大丈夫ですか？",
        a: "大丈夫です。Swift / SwiftUI / PDFKit で、PDFを扱うアプリや現場で入力するアプリをつくってきました。サーバー側（PHP / MySQL）と組み合わせたい場合も、まとめて対応できます。",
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
    ctaTitle: "どんな小さなことでも、\n一度お聞かせください。",
    ctaContact: "まずは気軽にご相談",
    ctaWorks: "Worksも見る",
  },
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: "ご相談、見積りのご依頼、ちょっとした技術の壁打ちまで。「こんなこと聞いていいのかな」という内容でも大丈夫です。拝見したうえで、平日2営業日以内に最初のお返事をします。",
    replyWithin: "Reply within 2 biz days",
    tellMe: "つくりたいもの、\n聞かせてください。",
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
      submitHint: "※ 受付後、平日2営業日以内に、必ず最初のお返事をします。",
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
    ctaContact: "まずは気軽にご相談",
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
          "いろいろな業種の業務フローの言語化 (案件の知見集約)",
        ],
      },
      {
        no: "03",
        label: "Thinking about",
        jp: "考えていること",
        items: [
          "個人事業の延長としての小規模法人化のタイミング設計",
          "受託と自社プロダクトの稼働比率の最適点",
          "お客さまと長くご一緒する、関わり方の作り方",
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
    ctaContact: "まずは気軽にご相談",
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
      "鈴木 颯（Hayate Suzuki）。業種を問わず、会社の困りごとを解決するフルスタックエンジニア。Webサイト・業務アプリ・Excelの自動化・AIの活用まで幅広く、小さなことから使い続けられる形まで、ひとりで設計・実装している。屋号は hayaweb。",
    bioStandard:
      "鈴木 颯（Hayate Suzuki）。エンジニア歴5年。業種を問わず会社の困りごとを引き受け、要件定義から運用までをひとりで完結する仕事を中心に活動。これまで建設の業務統合システム、現場用iPadアプリ FAR-Pad、医療系のプラットフォームなど業種をまたいで手がけてきた。PHP / Laravel / React / Next.js / Swift / SwiftUI / PDFKit / VBA を使い分け、紙やExcelで回っている作業を、無理なく使い続けられる形に置き換えるのが得意。屋号は hayaweb（ハヤテ由来）。",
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
    line1: "Any industry.",
    line2: "However small.",
    sub: "Manual paper and Excel work, a bit of automation, a website, a business app. Any industry, any size. If you're wondering whether something's too small to ask — it isn't. Please just get in touch.",
    en1: "どんな業種でも、",
    en2: "小さな困りごとから。",
    cta: "Start with a small question",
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
    title: "It starts\nwith listening.",
    sub: "Listen, fit the tool, start small. The three things I care about most.",
    items: [
      {
        no: "01",
        title: "Listen first",
        jp: "Your troubles, and how you work.",
        desc: "Any industry, any size. What you do, and where your time goes. I want to hear how the work actually happens — the parts that never make it into a document — before we decide on anything.",
      },
      {
        no: "02",
        title: "No fixed tool",
        jp: "Web, apps, Excel, AI.",
        desc: "A web app, an iPad app, Excel automation, putting AI to work. Not whatever's trendy — whatever actually fits your problem. I don't insist on any single tool.",
      },
      {
        no: "03",
        title: "Start small",
        jp: "Build it, fix it as you use it.",
        desc: "No big builds up front. We start from where it hurts most, you put it to use, and we feel out what's right and grow it from there.",
      },
    ],
  },
  visitor: {
    eyebrow: "[ → / Start here ]",
    title: "Not sure where\nto start?",
    sideNote: "Start wherever's\nclosest to you.",
    segments: [
      {
        no: "01",
        tag: "Thinking of asking",
        title: "Want something built",
        desc: "Any industry, any size. From a bit of Excel automation to a website or a business app. What I can take on, and roughly what it costs, is on the Services page. The smaller the question, the more welcome.",
        cta1: { label: "See Services", href: "/en/services" },
        cta2: { label: "Get in touch", href: "/en/contact" },
      },
      {
        no: "02",
        tag: "Want to know me",
        title: "Want to know more",
        desc: "Who I am and how I think about the work. Background and a few examples of what I've built, gathered here.",
        cta1: { label: "Read About", href: "/en/about" },
        cta2: { label: "Works", href: "/en/works" },
      },
      {
        no: "03",
        tag: "Curious about the tech",
        title: "Tech-curious",
        desc: "Technical articles, shader experiments, the making of this site — the maker's side of things (most articles are JP-only).",
        cta1: { label: "Journal (JP)", href: "/journal" },
        cta2: { label: "Playground", href: "/en/playground" },
      },
    ],
  },
  voices: {
    eyebrow: "[ 05 / Voices ]",
    title: "What clients say.",
    sideNote: "From people I've worked with.",
    intro: "Notes from people I've worked with, shared here as I get their okay to post them.",
    emptyLabel: "/ Coming soon",
    emptyText: "I'm gathering the ones I can share. Just a little longer.",
    items: [],
  },
  manifesto: {
    eyebrow: "[ 06 / Manifesto ]",
    text: "“Make the tedious bits a little easier.”",
    sub: " — Any industry, any size. From the smallest trouble to something you'll keep using, built by one person who owns it.",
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
      "Any industry, any size. Websites, business apps, Excel automation, putting AI to work — from the smallest trouble, built by one person.",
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
    timelineTitle: "Construction, medical,\nin-house — across industries.",
    skillsEyebrow: "[ 04 / Skills ]",
    skillsTitle: "Tech is just a means.\nChosen to fit you.",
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
          "On-the-ground operations literacy",
        ],
      },
    ],
    stanceEyebrow: "[ 05 / Stance ]",
    stanceTitle: "What I do, and what I don't.\nStated upfront.",
    stanceWill: "✓ Will do",
    stanceWont: "✗ Won't do",
    stanceWillItems: [
      "Process improvement for any industry (paper / Excel work → systems, small automations)",
      "Websites, business apps, and iPad apps — small ones welcome too",
      "Starting before the requirements are settled, PM + engineering as one role",
      "Build small, then grow it while you use it",
      "Putting AI to work in the build and in everyday tasks",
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
    sub: "A few examples of past work. An operations system, a field iPad app (FAR-Pad), a medical platform, internal web tools, Excel improvements — across different industries. Paper and Excel workflows reshaped into something usable. Case studies cover what can be shared under NDA. Full details are in Japanese only.",
    sideNote: "A few pieces\nof past work.",
    readCase: "Read case (JP)",
  },
  services: {
    eyebrow: "[ 03 / Services ]",
    title: "Services",
    sub: 'Six things I can do, broadly. Three ways to work together: monthly engagement, fixed-scope project, or one-off advisory. Any industry, any size. From a question as small as "could you do this?", let\'s find the shape that fits.',
    pickShape: "6 things × 3 ways.\nPick what fits.",
    threeWays: "6 areas · 3 ways to work",
    offeringsEyebrow: "[ Offerings ]",
    offeringsTitle: "Six things I do.",
    offeringsSub:
      "Web, apps, Excel, AI — the whole range. I'll suggest a mix starting from whatever fits your trouble. A single one is perfectly fine too.",
    offerings: [
      {
        no: "01",
        label: "Web System",
        jp: "Business web systems",
        desc: "Web business apps with PHP / Laravel / MySQL: login, admin, registering and searching and totting up data, handling files — the features your day-to-day work needs, in a form you can keep using.",
        tags: ["PHP", "Laravel", "CodeIgniter 4", "MySQL"],
      },
      {
        no: "02",
        label: "Field DX",
        jp: "Digitalizing the field",
        desc: "Turning the ledgers, daily reports, photo and inventory tracking you run on paper or Excel into something digital. Not just construction — manufacturing, logistics, retail, medical, any field. Without disrupting how you already work.",
        tags: ["Domain literacy", "Iterative rollout", "Ops design", "Paperless"],
      },
      {
        no: "03",
        label: "iPad / iOS",
        jp: "iPad app development",
        desc: "Swift / SwiftUI / PDFKit for apps that handle PDFs or capture input in the field: marking up, totting up, offline support, multi-device sync — built for how it's actually used on site.",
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
        q: "Can you help with my industry?",
        a: "Of course — industry doesn't matter. I've worked across construction, medical, and in-house product, but if you're running work on paper or Excel, we start by my hearing out how you currently do things, and sort it out together.",
      },
      {
        q: "Can I ask for Excel-only improvement?",
        a: "Yes — gladly. Rather than jumping to something big, it's best to start with tidying up and automating the Excel you already use. Many people start with a spot consultation (from ¥80,000).",
      },
      {
        q: "Is an iPad-app-only request okay?",
        a: "It is. I've built apps that handle PDFs and capture input in the field with Swift / SwiftUI / PDFKit. If you want it tied to a server side (PHP / MySQL), I can handle that together.",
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
    ctaTitle: "Whatever it is,\nhowever small.",
    ctaContact: "Start a conversation",
    ctaWorks: "See Works",
  },
  contact: {
    eyebrow: "[ 04 / Contact ]",
    title: "Contact",
    sub: 'Inquiries, estimates, or just a bit of technical sparring. Even "is this too small to ask?" is fine. I\'ll read it and send a first reply within 2 business days.',
    replyWithin: "Reply within 2 biz days",
    tellMe: "Tell me what you'd\nlike to make.",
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
          "Putting workflows from many industries into words (consolidating what I learn)",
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
      "Hayate Suzuki — a full-stack engineer who solves businesses' troubles, whatever the industry. Websites, business apps, Excel automation, putting AI to work — from the smallest task to something you'll keep using, designed and built solo. Brand: hayaweb.",
    bioStandard:
      "Hayate Suzuki — full-stack engineer with five years of experience. Takes on businesses' troubles regardless of industry, focused on solo, end-to-end work from requirements to operations. Past work spans industries: a construction operations system, the field iPad app FAR-Pad, a medical platform. Working across PHP / Laravel / React / Next.js / Swift / SwiftUI / PDFKit / VBA, the strength lies in reshaping the paper and Excel work a business runs on into something they can keep using. Brand: hayaweb.",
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
