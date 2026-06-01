// Quick send test for the deployed Worker.
// Usage: node test-send.mjs
//
// Adjust ENDPOINT / ORIGIN if needed.

const ENDPOINT = "https://hayaweb-contact.hayaweb.workers.dev";
const ORIGIN = "https://202504251918545813117.onamaeweb.jp";

const payload = {
  name: "テスト",
  email: "h.suzuki.works77@gmail.com",
  type: "spot",
  message: "Cloudflare Worker 経由のテスト送信です。これが Gmail に届けば本番稼働できる状態です。",
};

try {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Origin: ORIGIN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const body = await res.text();
  console.log(`STATUS: ${res.status}`);
  console.log(`BODY:   ${body}`);
  if (res.ok) {
    console.log("\n✔ OK — h.suzuki.works77@gmail.com の受信箱（と迷惑メールフォルダ）を確認してください。");
  } else {
    console.log("\n✗ FAILED — body と STATUS を確認してください。");
  }
} catch (e) {
  console.error("ERROR:", e instanceof Error ? e.message : e);
}
