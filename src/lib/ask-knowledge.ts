// 静的知識ベース。
// クライアントサイドでキーワード一致 + スコアリングで意図分類し、テンプレート応答を返す。

export type Intent = {
  id: string;
  label: string;
  keywords: readonly string[];
  responses: readonly string[];
  followUps?: readonly string[];
};

export const intents: readonly Intent[] = [
  {
    id: "who",
    label: "経歴・人物",
    keywords: [
      "誰", "経歴", "プロフ", "履歴", "who", "about", "自己紹介",
      "鈴木", "はやて", "颯", "hayate",
    ],
    responses: [
      "鈴木 颯 (Hayate Suzuki) と申します。建設業務に強いフルスタックエンジニアとして、Webシステム / iPadアプリ / Excel自動化 / AI活用を横断しています。\n\nエンジニア歴5年。ゲーム系・組込系を経てWebへ。建設業向けの業務統合システム、現場用iPadアプリ (FAR-Pad)、大手医療系プラットフォームなどに関わってきました。2024年から個人事業として活動を始め、2026年に hayaweb として正式に屋号化。\n\n詳しい経歴は About ページの Timeline に書いています。",
    ],
    followUps: ["どんな案件を受けてる？", "建設業の仕事も？", "得意な技術は？"],
  },
  {
    id: "services",
    label: "サービス・料金",
    keywords: [
      "料金", "価格", "値段", "見積", "費用", "コスト", "いくら", "単価",
      "サービス", "提供", "依頼", "業務委託", "請負", "スポット", "契約",
      "price", "cost", "fee", "service", "contract",
    ],
    responses: [
      "提供領域は6つ、関わり方は3つあります。\n\n**6つの提供領域**\n・業務Webシステム開発 (PHP / Laravel / MySQL)\n・建設業務 DX (図面・写真台帳・日報・備品管理)\n・iPadアプリ開発 (Swift / SwiftUI / PDFKit)\n・Excel・VBA 自動化\n・Webサイト・LP 制作\n・AI 活用支援\n\n**3つの関わり方**\n・業務委託 (月額): 月¥500,000〜\n・請負 (一括): 規模により¥800,000〜\n・スポット相談: 1セッション¥80,000〜\n\n詳しくは Services ページに。",
    ],
    followUps: ["どう使い分けるべき？", "建設業の仕事も？", "問い合わせたい"],
  },
  {
    id: "construction",
    label: "建設業 DX",
    keywords: [
      "建設", "現場", "図面", "写真台帳", "日報", "備品", "施工", "工事",
      "PDF", "FAR-Pad", "FAR Pad", "construction",
    ],
    responses: [
      "建設業務は中核領域です。図面・写真台帳・作業日報・備品管理・Excel台帳など、紙とExcel運用の流れを理解した上で、無理なく置き換える設計を得意としています。\n\n代表事例:\n・**建設業向け業務統合システム** — 勤怠・請求・業者ポータルを一気通貫で。PM兼フルスタックで一人完結 (2022-2024)\n・**FAR-Pad** — 大規模修繕工事向けiPadアプリ。PDF図面マーク配置・範囲集計・オフライン対応・複数端末同期 (Swift / SwiftUI / PDFKit)\n\nいきなり大規模化はせず、まず使い慣れたExcelの整理やスポット相談から始める進め方も可能です。",
    ],
    followUps: ["Excel改善だけでも頼める？", "iPadアプリの相談", "問い合わせたい"],
  },
  {
    id: "tech",
    label: "技術スタック",
    keywords: [
      "技術", "stack", "言語", "フレームワーク", "得意", "できる",
      "next", "react", "laravel", "php", "typescript", "swift", "swiftui", "pdfkit",
      "webgl", "vba", "excel", "mysql", "アプリ", "web", "ai",
    ],
    responses: [
      "メインで触っている技術はこの辺りです。\n\n**Backend / Web**: PHP / Laravel / CodeIgniter 4 / Node.js\n**Frontend**: React / Next.js / TypeScript / Tailwind / Inertia.js\n**DB**: MySQL / Access\n**Mobile / Native**: Swift / SwiftUI / PDFKit / iPadOS\n**Office Automation**: VBA / Excel関数 / GAS\n**AI / Tools**: ChatGPT / Claude / Claude Code / Cursor / GitHub Copilot / Git\n\nこのサイト自体 (hayaweb.jp) は Next.js 16 + Tailwind 4 + Motion + OGL で組んでいます。詳細は /colophon に。",
    ],
    followUps: ["このサイトはどう作った？", "建設業の事例", "デモを見たい"],
  },
  {
    id: "site",
    label: "このサイトについて",
    keywords: [
      "サイト", "作り方", "実装", "作った", "ビルド", "構成",
      "next.js 16", "colophon", "code", "コード",
    ],
    responses: [
      "このサイト (hayaweb.jp) は、テンプレートを一切使わずゼロから設計・実装しました。\n\n・Next.js 16 + React 19 + TypeScript\n・Tailwind CSS v4 (CSS Variables ベースのダークモード)\n・OGL で書いた抽象シェーダー (ヒーロー背景)\n・Motion で reveal アニメーション\n・cmdk で ⌘K コマンドパレット\n・View Transitions API でページ遷移演出\n\n設計指針と全技術選定は /colophon に、実装の深掘りは /journal/how-i-built-hayaweb に書いています。",
    ],
    followUps: ["シェーダーの中身は？", "ソースは公開してる？"],
  },
  {
    id: "availability",
    label: "受付状況",
    keywords: [
      "空き", "今", "受付", "available", "受注", "余裕", "スケジュール",
      "いつから", "begin", "start",
    ],
    responses: [
      "現在は **Limited slots** で、2026年 Q3〜Q4 に1〜2件の枠でご相談を受け付けています。\n\n稼働可能時間や着手時期は案件規模によります。まずは Contact から概要をお寄せください。平日2営業日以内に初動返信します。",
    ],
    followUps: ["問い合わせたい", "どんな案件向き？"],
  },
  {
    id: "contact",
    label: "お問い合わせ",
    keywords: [
      "連絡", "問い合わせ", "コンタクト", "メール", "話", "相談",
      "contact", "email", "reach",
    ],
    responses: [
      "ご連絡方法は3つあります。\n\n・**フォーム** /contact からどうぞ (推奨)\n・**メール** h.suzuki.works77@gmail.com\n・**X DM** @hayatedonda\n\n平日2営業日以内に必ず初動返信します。",
    ],
    followUps: ["どんな情報を送ればいい？"],
  },
  {
    id: "writing",
    label: "記事・ブログ",
    keywords: [
      "ブログ", "記事", "journal", "blog", "書", "読",
    ],
    responses: [
      "/journal で技術記事を書いています。現在3本:\n\n・hayaweb.jp を、ゼロから組んだ話 (8 min)\n・業務委託と請負、僕の使い分け方 (6 min)\n・ヒーローシェーダーを 300 行で書いた話 (10 min)\n\n更新は不定期、考えが整理できたタイミングで書いています。",
    ],
    followUps: ["他のページも見たい"],
  },
  {
    id: "values",
    label: "価値観・スタンス",
    keywords: [
      "価値観", "考え", "ポリシー", "理念", "なぜ", "why",
      "一人", "立ち上げ",
    ],
    responses: [
      "「紙・Excel・PDFの業務を、使いやすいシステムへ」が軸です。\n\n要件定義から運用までを一気通貫で見届けたときに、もっとも良い成果が出るという原体験があって、それを再現する仕事のしかたを選んできました。建設業や中小企業の現場業務を理解した上で、無理なく置き換える設計を重視しています。\n\nSES常駐や夜間オンコール待機など、成果ではなく場所や時間が縛られる契約はやっていません。詳しくは /about の Story と Stance に書いています。",
    ],
    followUps: ["やらない案件は？", "実績を見たい"],
  },
];

export type AskResult = {
  intent: Intent | null;
  score: number;
};

export function matchIntent(query: string): AskResult {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return { intent: null, score: 0 };

  let best: AskResult = { intent: null, score: 0 };

  for (const intent of intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      const lowKw = kw.toLowerCase();
      if (normalized.includes(lowKw)) {
        // Longer keywords are more specific = higher score
        score += lowKw.length;
      }
    }
    if (score > best.score) best = { intent, score };
  }
  return best;
}

export const suggestedQuestions: readonly string[] = [
  "経歴を教えて",
  "建設業の案件もできる？",
  "料金はどれくらい？",
  "Excel改善だけでも頼める？",
  "得意な技術は？",
  "今、案件受けてる？",
  "このサイトはどう作った？",
  "どう問い合わせる？",
];
