// 公開URL / 暫定URL の切替
// STAGE=onamae → お名前.com共用サーバー暫定設置
// それ以外      → 本番 https://hayaweb.jp/hp（STAGE=hayaweb で /hp/ の下に静的書き出し）

const stage = process.env.STAGE ?? "dev";
export const isOnamae = stage === "onamae";

export const siteUrl = isOnamae
  ? "https://202504251918545813117.onamaeweb.jp/hayaweb"
  : "https://hayaweb.jp/hp";

// 暫定URLは検索エンジンに index させない（本番URLが取れたら切替）
export const indexable = !isOnamae;
