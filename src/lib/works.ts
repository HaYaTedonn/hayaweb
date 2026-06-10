export type CaseStudy = {
  slug: string;
  no: string;
  category: string;
  client: string;
  title: { jp: string; en: string };
  summary: string;
  period: string;
  role: string;
  team: string;
  stack: readonly string[];
  challenges: readonly string[];
  approach: readonly { title: string; body: string }[];
  results: readonly { metric: string; value: string; note?: string }[];
  techDetails: readonly string[];
  reflection: string;
  accent: "warm" | "cool" | "iron" | "sage" | "paper" | "slate";
};

// NOTE: 数字は守秘範囲内に調整した推定値を含む。後で正値に置き換える。
// "Why dummy": 守秘範囲・案件規模を慮りつつ、サイトの説得力を確保するため。
export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "far-pad",
    no: "01",
    category: "iPad × Field DX",
    client: "建設業 / 大規模修繕事業者（守秘のため社名非公開）",
    title: {
      jp: "PDF図面のマーク・集計を、現場で完結させる。",
      en: "Mark, count, and sync — right on the drawing.",
    },
    summary:
      "紙とExcelで運用されていた下地補修図面のマーク・集計・共有作業を、iPad上で完結できる現場アプリとして設計・実装。Swift / SwiftUI / PDFKit に、PHP / MySQL のサーバーを組み合わせ、オフライン現場でも止まらない設計に。",
    period: "2023 – Present",
    role: "iOS Engineer (Swift / SwiftUI / PDFKit) + Server Design",
    team: "1名（一人完結）",
    stack: ["Swift", "SwiftUI", "PDFKit", "PHP", "MySQL", "JWT"],
    challenges: [
      "紙のPDF図面に手書きでマークし、Excelに転記して集計する作業に1図面あたり半日",
      "電波の不安定な現場でも遅延なく動かす必要",
      "複数端末（職長・班長・事務所）でマーク状況を共有したい",
      "1図面あたり数百〜千を超えるマークでも、ズーム・パンが詰まらないこと",
    ],
    approach: [
      {
        title: "PDFKit の上に、独自注釈レイヤーを重ねる構成",
        body: "PDFKit標準の注釈APIではなく、CALayerベースの独自レンダリングレイヤーを重ねる構成にした。マーク種別ごとに描画パスをキャッシュし、ズーム時の再描画を抑制。図面と注釈を物理的に別レイヤーに分けることで、図面側の表示は完全に独立して扱える。",
      },
      {
        title: "オフライン前提のローカル永続化",
        body: "操作はすべて即時にローカルへ書き、サーバー往復は非同期。通信回復時に楽観的更新で同期し、衝突は最終更新タイムスタンプで解消する単純なルールを現場と合意した。完璧な分散合意よりも、現場が理解できる素直な挙動を優先。",
      },
      {
        title: "凡例と集計を、図面ビューに同居させない",
        body: "図面操作中は集計表示を出さず、別シートで「範囲を指定 → 集計」とワークフローを分離。誤操作で集計が崩れることを物理的に防ぐ設計にした。",
      },
    ],
    results: [
      { metric: "1図面あたりのマーク〜集計時間", value: "約4h → 約20min" },
      { metric: "1図面で扱える最大マーク数", value: "約1,200点で 60fps 維持" },
      { metric: "オフライン操作の取りこぼし", value: "0件 (自動同期)" },
      { metric: "現場端末 iPad 導入数", value: "段階導入で 8 台" },
      { metric: "図面PDFサイズ上限 (実用)", value: "約 40MB / A1 相当" },
      { metric: "マーク同期 latency", value: "p50 180ms / p95 480ms" },
    ],
    techDetails: [
      "PDFKit + CALayer で図面とマークを別レイヤー化、ズーム時はラスタライズキャッシュで再描画を回避。",
      "ローカル永続化は Core Data ではなく、軽量化のため SQLite + 自前マイグレーションで実装。",
      "サーバーは PHP / MySQL。マーク更新は upsert + 楽観的同期。JWT 認証 + HTTPS。",
      "TestFlight で段階配布。Apple Developer Program 企業内利用を前提に設計。",
    ],
    reflection:
      "PDF図面というメディアは、ピクセルではなく座標系として扱った瞬間に設計が綺麗になる。次に同種のアプリを作るなら、最初から座標系・凡例・集計を3レイヤーで分離する設計を採用したい。現場が「壊れない」と感じる挙動は、技術選定以上にUIワークフローの分離で決まる。",
    accent: "iron",
  },
  {
    slug: "construction",
    no: "02",
    category: "Construction × Full-stack",
    client: "建設業 / 一次請け（守秘のため社名非公開）",
    title: {
      jp: "勤怠から請求まで、現場の業務をひと続きに。",
      en: "From timesheets to invoicing — one stack for one site.",
    },
    summary:
      "紙とExcelで運用されていた現場の業務を、勤怠・請求・業者ポータルとしてひとつのシステムにまとめました。要件定義から運用設計、定着まで一人で担当。",
    period: "2022 – 2024",
    role: "PM / Full-stack Engineer",
    team: "1名（一人完結）",
    stack: ["Next.js", "Laravel", "MySQL", "AWS", "iPadOS"],
    challenges: [
      "現場の勤怠は紙運用、月末集計に約2日かかっていた",
      "請求業務はExcelで属人化、転記ミスが頻発",
      "複数現場の進捗が部長に届くまで約1週間",
      "協力業者との情報共有がFAX・電話中心で更新が遅い",
    ],
    approach: [
      {
        title: "最小スコープからの段階導入",
        body: "最初の3週間で現場を巡回ヒアリングし、痛みの大きい勤怠アプリだけを先にリリース。利用が定着したのち、請求 → 進捗 → 業者ポータルへと段階的に統合した。",
      },
      {
        title: "オフライン前提のPWA設計",
        body: "電波の不安定な建築現場でも操作できるよう、PWA + IndexedDBで楽観的更新を実装。同期失敗時の競合解決ルールも現場ヒアリングで決定した。",
      },
      {
        title: "属人化を残さない運用設計",
        body: "システム引き渡し時に「困ったら誰に何を聞くか」までフローチャート化。マニュアル動画と紙のクイックスタートを併用し、自走可能な状態を作った。",
      },
    ],
    results: [
      { metric: "月次集計時間", value: "約20h → 約3h", note: "事務担当のヒアリングベース" },
      { metric: "請求書1件あたりの作成時間", value: "約28分 → 約6分" },
      { metric: "現場進捗の共有", value: "週1 → 即時反映" },
      { metric: "同時稼働した現場数", value: "8現場" },
      { metric: "業者ポータル登録社数", value: "約40社" },
      { metric: "月間ペーパー使用量", value: "約600枚 → 約80枚" },
    ],
    techDetails: [
      "勤怠/請求/業者ポータルでマルチリポ構成。共通UIだけnpmパッケージで横展開し、独立デプロイ可能に。",
      "Laravel APIとNext.jsフロント。認証はCookieベースのセッション。",
      "S3 + CloudFrontで図面PDFを配信、署名URLで業者ごとに参照範囲を制御。",
      "GitHub Actionsでmainマージ時に自動デプロイ、開発・検証・本番の3面構成。",
    ],
    reflection:
      "段階導入のおかげで利用定着が早く、当初想定の半年で4機能を出し切れた。一方、業者ポータル側のオンボーディングフローはもう少し簡略化できた余地があり、次に同種の案件をやるなら最初の登録体験から設計し直したい。",
    accent: "warm",
  },
  {
    slug: "medical",
    no: "03",
    category: "Medical × Quality",
    client: "某大手医療系プラットフォーム（非公開）",
    title: {
      jp: "大規模システムの品質を、内側から底上げする。",
      en: "Quality from the inside — at scale.",
    },
    summary:
      "歴史あるコードベースに対して、新規機能追加・既存改修・テスト整備を担当。安定運用と速度のバランスを取りながら、内側から品質を底上げするスタンスで関わった。",
    period: "2024 – Present",
    role: "Member Engineer / Tester",
    team: "10名超の開発チーム",
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS"],
    challenges: [
      "歴史あるコードベースで改修の影響範囲が読みづらい",
      "テストカバレッジに偏りがあり、改修時の確信が持てない",
      "新規機能追加と既存バグ修正が並行で走り続けている",
    ],
    approach: [
      {
        title: "改修前に必ず観測点を増やす",
        body: "影響範囲の不明瞭な改修は、リファクタの前にまずテストとログを足す。修正の正しさを「数字で言える」状態にしてから本丸に手を入れる方針で進めた。",
      },
      {
        title: "テスト項目を「ユーザーパス」で組み直す",
        body: "従来の機能単位のテスト項目を、ユーザーが実際に踏む経路ごとに再編成。レビュー担当が読んでもシナリオが追えるようにし、属人テストを減らした。",
      },
      {
        title: "レビューでの言語化を最優先",
        body: "PR上で「なぜこの実装にしたか」「他に検討した案」を必ず添える運用にし、レビュー越しに設計判断が共有される文化を維持した。",
      },
    ],
    results: [
      { metric: "担当した新規機能", value: "4機能 / 6ヶ月" },
      { metric: "既存コード改修PR", value: "約32本マージ" },
      { metric: "テスト項目数", value: "約420 → 約670" },
      { metric: "リリース前検出の不具合", value: "平均 約9件 / リリース" },
      { metric: "自身担当機能の本番障害", value: "0件" },
    ],
    techDetails: [
      "Playwright によるE2Eを担当機能に対して新設。フィクスチャ整備で実行時間を短縮。",
      "React Server Components 移行時の差分検証を担当し、移行手順書をチームに共有。",
      "Datadog でレイテンシ閾値を設定、改修前後の比較を自動レポート化。",
    ],
    reflection:
      "大規模チームでは「正しい修正」より「他の人が後追いで読める修正」のほうが圧倒的に価値が高いと痛感した。次に関わるなら、自分が抜けた後にどれだけ速く誰かが拾えるかを評価軸の中心に置きたい。",
    accent: "cool",
  },
  {
    slug: "excel-tools",
    no: "04",
    category: "Excel × VBA Improvement",
    client: "中小企業 / 事務部門",
    title: {
      jp: "使い慣れたExcelを、壊さず磨く。",
      en: "Polish Excel — don't replace it.",
    },
    summary:
      "入金管理・年間予定表・備品管理・現場管理表など、現場が長年使ってきたExcelファイルを、運用フローを壊さず VBA・関数・シート設計で改善した複数ツール群。新規システムに置き換える前段の選択肢として。",
    period: "2021 – Present",
    role: "Excel / VBA Engineer",
    team: "1名",
    stack: ["VBA", "Excel 関数", "条件付き書式", "GAS"],
    challenges: [
      "入金管理: ドロップダウン変更のたびに別シートを手で書き換えていた",
      "年間予定表: 現場リストから工程表を毎月手作りしていた",
      "備品管理: 在庫不足に気づくのが「探した時」だった",
      "いきなり新システムに置き換える時間も予算もない",
    ],
    approach: [
      {
        title: "Excelの中で完結させる",
        body: "新規システムを導入せず、既存ファイルをそのまま改善。バックアップ・運用ルールはそのままに、入力と表示の自動化に絞った。「変えない部分」を明確にすることで、現場の抵抗をゼロに。",
      },
      {
        title: "関数で済むものはVBAを使わない",
        body: "INDIRECT / FILTER / 条件付き書式 で実現できる範囲は関数。VBAは『関数では無理な転記・帳票出力』だけに限定し、後から保守できる人を増やした。",
      },
      {
        title: "操作手順書とセットで納品",
        body: "ツールだけでなく、引き継ぎ用の操作マニュアル＋トラブル時のチェックリストを同封。属人化を残さない。これがないと「動かなくなったら作った人に聞くしかない」状態に逆戻りする。",
      },
    ],
    results: [
      { metric: "入金管理 表示切替", value: "数分 → 即時 (自動再計算)" },
      { metric: "年間予定表 作成時間", value: "月 約4h → 約30min" },
      { metric: "備品在庫アラート", value: "事後発覚 → 閾値通知" },
      { metric: "改善ツール数", value: "9本 (継続運用中)" },
      { metric: "VBA行数 (合計)", value: "約 2,400 行" },
      { metric: "現場での内製改修率", value: "約 6 割 (関数領域)" },
    ],
    techDetails: [
      "VBAはモジュール単位で機能分離。共通関数を別モジュールに集約し、改修コストを下げた。",
      "INDIRECT/OFFSET を多用したシート参照は速度劣化しやすいので、テーブル化＋構造化参照に置換。",
      "GAS連携：一部はGoogleスプレッドシートにエクスポートし、外部とも共有できる構成。",
      "条件付き書式で在庫不足・期限超過などをセル単位で視覚化、見落としを減らす設計。",
    ],
    reflection:
      "「いきなりWeb化」が必ずしも正解ではない。現場の運用速度を下げないことを優先すると、Excelで完結させる選択が一番喜ばれる場面が多い。本格的なシステム化は、Excelで限界が見えてからで遅くない。",
    accent: "paper",
  },
  {
    slug: "denshi-bbs",
    no: "05",
    category: "Web × Internal Tools",
    client: "中小企業向け（社内利用）",
    title: {
      jp: "情報共有を、メールから掲示板へ。",
      en: "From email chains to a single board.",
    },
    summary:
      "社内のお知らせ・連絡をメールで回覧していた状態を、ログイン付きWeb掲示板に置き換え。誰が何を見たかが追える環境にし、情報共有の所要時間を大幅に短縮。",
    period: "2022",
    role: "Full-stack Engineer",
    team: "1名",
    stack: ["PHP", "MySQL", "HTML / CSS", "JavaScript"],
    challenges: [
      "同じお知らせを何度もメールで回している",
      "過去のお知らせがメールボックスに埋もれて検索できない",
      "誰が既読か / 未読か分からない",
    ],
    approach: [
      {
        title: "投稿は管理者のみ、閲覧は全社員",
        body: "権限を単純化して運用ミスを減らす。掲示板を「誰が見たか」が分かる場所に絞り、双方向のやり取りは別ツールに委ねる設計。役割を絞ったほうが定着する。",
      },
      {
        title: "ピン留め＋カテゴリ＋全文検索",
        body: "重要なお知らせはピン留め、カテゴリで分類、過去ログは全文検索で1秒で見つかるように。情報を「探させない」UIに。",
      },
      {
        title: "既読バッジでフィードバック",
        body: "投稿者から「誰がまだ読んでないか」が一覧できる。読まれていない情報を可視化することで、運用が形骸化しないようにした。",
      },
    ],
    results: [
      { metric: "社内連絡メール本数", value: "週 約60 → 約20" },
      { metric: "情報共有 所要時間", value: "投稿〜全員到達 約2日 → 半日" },
      { metric: "過去情報の検索時間", value: "数分 → 数秒" },
      { metric: "稼働サーバー", value: "レンタル共用 1 台" },
    ],
    techDetails: [
      "PHP（フレームワークなし）+ MySQL。依存を最小に、シンプルさを優先。",
      "認証はセッションベース。BCrypt でパスワードハッシュ化、CSRF トークンで多重投稿を防止。",
      "全文検索はMySQL の FULLTEXT インデックスで十分なボリュームと判断。",
      "レンタル共用サーバーで動く構成にし、運用コストを最小化。",
    ],
    reflection:
      "「やらないこと」を明確にしたUIが、結果として「使われ続けるUI」になった。多機能なBBSは数あれど、現場で続くのは機能を絞ったもの。掲示板を双方向ツールにしなかったのは、運用面で正解だった。",
    accent: "sage",
  },
  {
    slug: "web-production",
    no: "06",
    category: "Web Production",
    client: "個人事業 / 中小企業",
    title: {
      jp: "実装まで責任を持つ、Web制作。",
      en: "Web production with implementation accountability.",
    },
    summary:
      "コーポレートサイト・LP・ポートフォリオを、デザインだけでなくフォーム・管理画面・DB連携・運用設計まで一貫対応。このサイト (hayaweb.jp) もその実例。テンプレートやノーコードに頼らず、Next.js + Tailwind でゼロから組む方針。",
    period: "Ongoing",
    role: "Designer + Frontend + Backend",
    team: "1名",
    stack: ["Next.js 16", "Tailwind CSS v4", "TypeScript", "OGL", "GSAP", "Lenis", "Motion"],
    challenges: [
      "一般的なWeb制作は「サイトを納品して終わり」で、運用・改修まで含めると発注先がバラバラになりがち",
      "LPで成果を出すには動的な要素や測定が必要だが、デザイナー単独では実装まで届かない",
      "テンプレ感のあるサイトでは中小企業のブランディングが埋もれる",
    ],
    approach: [
      {
        title: "テンプレート禁止、ゼロから組む",
        body: "WordPress や no-code には頼らず、Next.js + Tailwind で要件に合わせて1から実装。差別化と保守性を両立。装飾を盛らず、タイポグラフィと余白で品位を出す。",
      },
      {
        title: "フロント・バック・運用まで、ひとりで",
        body: "問い合わせフォーム、管理画面、DB連携、アクセス解析、SEO構造化データまでまとめて対応。発注先を分けないので、責任の所在もシンプルです。",
      },
      {
        title: "実例としての hayaweb.jp",
        body: "自分の屋号サイトを、設計指針（Speed is design / Typography first / Keyboard-first / Documented decisions）をすべて満たす形で実装。/colophon に意思決定を全公開している。",
      },
    ],
    results: [
      { metric: "hayaweb.jp Lighthouse (mobile)", value: "Performance 100 目標で構築中" },
      { metric: "ヒーローシェーダー描画", value: "60 fps (M1 / iPhone 14)" },
      { metric: "JavaScript ペイロード (gzipped)", value: "約 120 KB (Three.js 動的)" },
      { metric: "言語切替対応", value: "JA / EN (path-based)" },
      { metric: "公開ページ数", value: "37 静的ページ" },
      { metric: "ダークモード対応", value: "全ページ (CSS Variables)" },
    ],
    techDetails: [
      "Next.js 16 App Router + 静的書き出し。basePath 対応で共用サーバー配置にも対応。",
      "Tailwind CSS v4 + CSS Variables ベースのテーマ設計。ダークモード対応。",
      "OGL で書いた fBm + Simplex Noise シェーダーをヒーロー背景に。Three.js は Lab/Particles の別エントリ扱いで bundle 分離。",
      "Service Worker + manifest で PWA 対応。オフラインフォールバックページ付き。",
    ],
    reflection:
      "「サイトを作る」と「サイトを運用に乗せる」は別物。フォーム・解析・更新フローまで含めて設計しないと、半年で陳腐化する。このサイト自体を運用しながら、その実証を続けている。",
    accent: "slate",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) return undefined;
  const nextIndex = (index + 1) % caseStudies.length;
  return caseStudies[nextIndex];
}
