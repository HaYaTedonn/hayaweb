# hayaweb-contact (Cloudflare Worker)

`hayaweb.jp` の Contact フォームから JSON を受け取り、Resend 経由でメール送信する単一 Worker。

## セットアップ

### 1. Resend アカウント

1. https://resend.com にサインアップ
2. ドメイン `hayaweb.jp` を追加し、DNS の TXT/CNAME を検証
   - 暫定的に `onresend.com` 経由で動作確認したい場合は、Resend のデフォルト送信ドメインを `MAIL_FROM` に設定
3. API Key を発行（Worker から使用）

### 2. Cloudflare Worker

```bash
cd worker
npm install
npx wrangler login

# 必須シークレット
npx wrangler secret put RESEND_API_KEY
# → Resend で発行した API Key を貼り付け

# （任意）Cloudflare Turnstile の secret
npx wrangler secret put TURNSTILE_SECRET_KEY

# （任意）レート制限用 KV
npx wrangler kv:namespace create RATE_LIMIT
# → 出力された id を wrangler.toml の [[kv_namespaces]] にコピー
```

`wrangler.toml` の `MAIL_FROM` / `MAIL_TO` を必要に応じて編集してから:

```bash
npm run deploy
```

デプロイ後、`https://hayaweb-contact.<your-subdomain>.workers.dev` で公開される。
カスタムドメイン (`contact.hayaweb.jp` 等) を当てる場合は wrangler.toml の `[[routes]]` を有効化し、`wrangler deploy` を再実行。

### 3. フロントエンド側の env

サイトのビルド時に Worker URL を env から差し込む:

```bash
# 開発
NEXT_PUBLIC_CONTACT_ENDPOINT=https://hayaweb-contact.<your-subdomain>.workers.dev npm run dev

# 本番ビルド (onamae静的)
NEXT_PUBLIC_CONTACT_ENDPOINT=https://contact.hayaweb.jp STAGE=onamae npm run build
```

`NEXT_PUBLIC_CONTACT_ENDPOINT` が未設定なら、フォームは旧来の `mailto:` 起動にフォールバックする。

## ローカル動作確認

```bash
cd worker
npm run dev
# → http://localhost:8787 で listen

# 別タブで:
curl -X POST http://localhost:8787 \
  -H 'Origin: http://localhost:3000' \
  -H 'Content-Type: application/json' \
  -d '{"name":"test","email":"x@example.com","type":"spot","message":"ローカル動作確認のテスト送信"}'
```

## アーキテクチャ

```
[Browser] ──POST──▶ [CF Worker: hayaweb-contact]
                       │  - CORS (allowlist)
                       │  - Honeypot
                       │  - Rate limit (KV, 5/h/IP)
                       │  - Turnstile (任意)
                       │  - validate
                       └──▶ [Resend API] ──▶ [Gmail: h.suzuki.works77@gmail.com]
```

## 守るべきこと

- `RESEND_API_KEY` は **必ず secret** で投入する (`wrangler secret put`)。`wrangler.toml` の `[vars]` には書かない
- `MAIL_FROM` の差出人は Resend で **検証済みドメインのアドレス** であること
- ALLOWED_ORIGINS は `src/index.ts` でハードコードしているので、本番ドメイン取得後に修正＆redeploy
