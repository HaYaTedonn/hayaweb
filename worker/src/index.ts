/**
 * hayaweb-contact — Cloudflare Worker
 *
 * Receives JSON from the static site's Contact form, validates it,
 * and sends an email via Resend. Designed to be deployed as a single
 * Worker reachable at e.g. https://contact.hayaweb.workers.dev/ .
 *
 * Required env / secrets (wrangler.toml + `wrangler secret put`):
 *   RESEND_API_KEY       — Resend API key (secret)
 *   MAIL_FROM            — verified sender, e.g. "hayaweb Contact <contact@hayaweb.jp>"
 *   MAIL_TO              — h.suzuki.works77@gmail.com
 *   TURNSTILE_SECRET_KEY — (optional) Cloudflare Turnstile secret for anti-bot
 *
 * Bindings (wrangler.toml):
 *   [[kv_namespaces]]
 *   binding = "RATE_LIMIT"   (used as a cheap IP rate-limit)
 *
 * CORS: requests are accepted from ALLOWED_ORIGINS only.
 */

const ALLOWED_ORIGINS = new Set<string>([
  "https://hayaweb.jp",
  "https://www.hayaweb.jp",
  "https://202504251918545813117.onamaeweb.jp",
  "http://localhost:3000",
]);

const TYPE_VALUES = ["engagement", "project", "spot", "other"] as const;
const SOURCE_VALUES = ["search", "sns", "referral", "other", ""] as const;

type Env = {
  RESEND_API_KEY: string;
  MAIL_FROM: string;
  MAIL_TO: string;
  TURNSTILE_SECRET_KEY?: string;
  RATE_LIMIT?: KVNamespace;
};

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  type?: string;
  message?: string;
  budget?: string;
  schedule?: string;
  source?: string;
  locale?: "ja" | "en";
  // Honeypot — must be empty.
  website?: string;
  // Optional Turnstile token.
  turnstile?: string;
};

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = ALLOWED_ORIGINS.has(origin);

    // Preflight.
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(allowed ? origin : ""),
      });
    }

    if (request.method !== "POST") {
      return json({ error: "method-not-allowed" }, 405, allowed ? origin : "");
    }
    if (!allowed) {
      return json({ error: "forbidden-origin" }, 403, "");
    }

    // Rate limit: 5 sends per hour per IP.
    const ip = request.headers.get("CF-Connecting-IP") ?? "0.0.0.0";
    if (env.RATE_LIMIT) {
      const key = `rl:${ip}`;
      const count = Number((await env.RATE_LIMIT.get(key)) ?? "0");
      if (count >= 5) {
        return json({ error: "rate-limited", retryAfter: 3600 }, 429, origin);
      }
      ctx.waitUntil(
        env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: 3600 }),
      );
    }

    let body: Payload;
    try {
      body = (await request.json()) as Payload;
    } catch {
      return json({ error: "invalid-json" }, 400, origin);
    }

    // Honeypot — silently accept but do nothing.
    if (body.website && body.website.trim() !== "") {
      return json({ ok: true }, 200, origin);
    }

    // Optional Turnstile verification.
    if (env.TURNSTILE_SECRET_KEY) {
      if (!body.turnstile) {
        return json({ error: "captcha-required" }, 400, origin);
      }
      const ok = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, body.turnstile, ip);
      if (!ok) {
        return json({ error: "captcha-failed" }, 400, origin);
      }
    }

    const validation = validate(body);
    if (!validation.ok) {
      return json(
        { error: "validation-failed", issues: validation.issues },
        400,
        origin,
      );
    }
    const v = validation.value;

    const { subject, text } = buildEmail(v);

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [env.MAIL_TO],
        reply_to: v.email,
        subject,
        text,
      }),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text().catch(() => "");
      console.error("Resend send failed", resendRes.status, detail);
      return json({ error: "send-failed" }, 502, origin);
    }

    return json({ ok: true }, 200, origin);
  },
} satisfies ExportedHandler<Env>;

// ── Helpers ──────────────────────────────────────────────────

function corsHeaders(origin: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin || "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(origin),
    },
  });
}

type ValidIssue = { field: string; reason: string };

function validate(p: Payload):
  | { ok: true; value: Required<Pick<Payload, "name" | "email" | "type" | "message">> & Payload }
  | { ok: false; issues: ValidIssue[] } {
  const issues: ValidIssue[] = [];
  const trim = (s: unknown) => (typeof s === "string" ? s.trim() : "");

  const name = trim(p.name);
  if (!name) issues.push({ field: "name", reason: "required" });
  if (name.length > 80) issues.push({ field: "name", reason: "max-80" });

  const email = trim(p.email);
  if (!email) issues.push({ field: "email", reason: "required" });
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    issues.push({ field: "email", reason: "invalid" });

  const company = trim(p.company);
  if (company.length > 200) issues.push({ field: "company", reason: "max-200" });

  const type = trim(p.type);
  if (!type) issues.push({ field: "type", reason: "required" });
  else if (!(TYPE_VALUES as readonly string[]).includes(type))
    issues.push({ field: "type", reason: "invalid" });

  const message = trim(p.message);
  if (message.length < 10) issues.push({ field: "message", reason: "min-10" });
  if (message.length > 4000) issues.push({ field: "message", reason: "max-4000" });

  const budget = trim(p.budget);
  if (budget.length > 200) issues.push({ field: "budget", reason: "max-200" });

  const schedule = trim(p.schedule);
  if (schedule.length > 200) issues.push({ field: "schedule", reason: "max-200" });

  const source = trim(p.source);
  if (source && !(SOURCE_VALUES as readonly string[]).includes(source))
    issues.push({ field: "source", reason: "invalid" });

  if (issues.length > 0) return { ok: false, issues };

  return {
    ok: true,
    value: {
      name,
      email,
      company: company || undefined,
      type,
      message,
      budget: budget || undefined,
      schedule: schedule || undefined,
      source: source || undefined,
      locale: p.locale === "en" ? "en" : "ja",
    },
  };
}

function buildEmail(v: {
  name: string;
  email: string;
  company?: string;
  type: string;
  message: string;
  budget?: string;
  schedule?: string;
  source?: string;
  locale?: "ja" | "en";
}) {
  const isJa = v.locale !== "en";
  const subject = isJa
    ? `[hayaweb / Contact] ${v.type} — ${v.name} さま`
    : `[hayaweb / Contact] ${v.type} — ${v.name}`;
  const lines = isJa
    ? [
        `お名前: ${v.name}`,
        `メール: ${v.email}`,
        v.company ? `会社/組織: ${v.company}` : null,
        `相談カテゴリ: ${v.type}`,
        v.budget ? `想定予算: ${v.budget}` : null,
        v.schedule ? `想定スケジュール: ${v.schedule}` : null,
        v.source ? `知ったきっかけ: ${v.source}` : null,
        "",
        "── ご相談内容 ──",
        v.message,
        "",
        "（送信元: hayaweb.jp Contact フォーム / Cloudflare Worker）",
      ]
    : [
        `Name: ${v.name}`,
        `Email: ${v.email}`,
        v.company ? `Company: ${v.company}` : null,
        `Inquiry type: ${v.type}`,
        v.budget ? `Budget: ${v.budget}` : null,
        v.schedule ? `Schedule: ${v.schedule}` : null,
        v.source ? `Source: ${v.source}` : null,
        "",
        "── Message ──",
        v.message,
        "",
        "(Sent from the hayaweb.jp contact form / Cloudflare Worker)",
      ];

  return { subject, text: lines.filter(Boolean).join("\n") };
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  form.append("remoteip", ip);
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body: form },
  );
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}
