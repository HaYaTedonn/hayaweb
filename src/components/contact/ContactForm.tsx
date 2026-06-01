"use client";

import { type FormEvent, useState } from "react";
import { Phrases } from "@/components/ui/Phrases";
import { cn } from "@/lib/cn";
import { type ContactField, type ContactInput, contactSchema } from "@/lib/contact-schema";
import { useLocale } from "@/lib/i18n";

type State = {
  status: "idle" | "submitting" | "success" | "error";
  errorBanner?: string;
  errors?: Partial<Record<ContactField, string>>;
};

const contactEmail = "h.suzuki.works77@gmail.com";

// Configured at build time via NEXT_PUBLIC_CONTACT_ENDPOINT.
// When unset (e.g. before the Worker is deployed), the form falls back
// to launching the user's mail client — same behavior as before.
const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

const fieldErrorMessages = {
  ja: {
    required: "入力してください",
    "invalid email": "正しい形式のメールアドレスを入力してください",
    "min 10 chars": "10文字以上でお願いします",
    "80 chars max": "80文字以内でお願いします",
    "200 chars max": "200文字以内でお願いします",
    "4000 chars max": "4000文字以内でお願いします",
  } as Record<string, string>,
  en: {
    required: "Required",
    "invalid email": "Please enter a valid email",
    "min 10 chars": "At least 10 characters",
    "80 chars max": "80 characters max",
    "200 chars max": "200 characters max",
    "4000 chars max": "4000 characters max",
  } as Record<string, string>,
};

export function ContactForm() {
  const [state, setState] = useState<State>({ status: "idle" });
  const { t, locale } = useLocale();

  if (state.status === "success") {
    return <SuccessPanel />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    // Honeypot — if a bot filled the hidden field, silently no-op.
    if ((formData.get("website") as string | null)?.trim()) {
      setState({ status: "success" });
      return;
    }

    const raw = Object.fromEntries(formData.entries());
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      const errors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const path = issue.path[0] as ContactField | undefined;
        if (path && !errors[path]) {
          errors[path] = fieldErrorMessages[locale][issue.message] ?? issue.message;
        }
      }
      setState({
        status: "error",
        errorBanner: t.contact.form.errorBanner,
        errors,
      });
      return;
    }

    setState({ status: "submitting" });

    // Worker endpoint configured → send via fetch.
    if (contactEndpoint) {
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...parsed.data, locale }),
        });
        if (res.ok) {
          setState({ status: "success" });
          return;
        }
        // Surface a recognizable failure to the user; encourage mail fallback.
        setState({
          status: "error",
          errorBanner: t.contact.form.errorBanner,
        });
        return;
      } catch {
        // Network failure — fall through to mailto: as a last resort.
      }
    }

    // Fallback: launch the user's mail client with prefilled content.
    const mailto = buildMailto(parsed.data, locale);
    window.location.href = mailto;
    setTimeout(() => setState({ status: "success" }), 800);
  };

  const submitting = state.status === "submitting";
  const f = t.contact.form;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      <Row>
        <Field
          name="name"
          label={f.name}
          required
          requiredLabel={f.required}
          error={state.errors?.name}
          autoComplete="name"
        />
        <Field
          name="email"
          type="email"
          label={f.email}
          required
          requiredLabel={f.required}
          error={state.errors?.email}
          autoComplete="email"
        />
      </Row>

      <Row>
        <Field
          name="company"
          label={f.company}
          optional
          optionalLabel={f.optional}
          error={state.errors?.company}
          autoComplete="organization"
        />
        <SelectField
          name="type"
          label={f.typeLabel}
          required
          requiredLabel={f.required}
          options={f.inquiryTypes}
          selectLabel={f.select}
          error={state.errors?.type}
        />
      </Row>

      <TextareaField
        name="message"
        label={f.message}
        required
        requiredLabel={f.required}
        error={state.errors?.message}
        placeholder={f.messagePlaceholder}
      />

      <Row>
        <Field
          name="budget"
          label={f.budget}
          optional
          optionalLabel={f.optional}
          placeholder={f.budgetPlaceholder}
          error={state.errors?.budget}
        />
        <Field
          name="schedule"
          label={f.schedule}
          optional
          optionalLabel={f.optional}
          placeholder={f.schedulePlaceholder}
          error={state.errors?.schedule}
        />
      </Row>

      <SelectField
        name="source"
        label={f.source}
        optional
        optionalLabel={f.optional}
        options={f.sources}
        selectLabel={f.select}
        error={state.errors?.source}
      />

      {/* Honeypot — visually hidden but reachable by bots that fill every field. */}
      <div
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
        style={{ position: "absolute", left: "-9999px" }}
      >
        <label htmlFor="website">Leave empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.errorBanner ? (
        <p role="alert" className="font-mono text-[12px] uppercase tracking-[0.18em] text-red-600">
          ! {state.errorBanner}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-subtle pt-8 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-muted max-w-md">{f.submitHint}</p>
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "group inline-flex items-center justify-center gap-3 rounded-full bg-foreground px-8 py-4 text-[13px] font-medium text-inverse",
            "transition-all duration-300 ease-[var(--ease-out-expo)]",
            "hover:bg-foreground/90",
            "disabled:opacity-50 disabled:cursor-not-allowed",
          )}
        >
          <span>{submitting ? f.submitting : f.submit}</span>
          <span
            aria-hidden="true"
            className={cn(
              "transition-transform duration-300 ease-[var(--ease-out-expo)]",
              submitting ? "animate-pulse" : "group-hover:translate-x-0.5",
            )}
          >
            →
          </span>
        </button>
      </div>
    </form>
  );
}

function buildMailto(values: ContactInput, locale: "ja" | "en"): string {
  const isJa = locale === "ja";
  const subject = isJa
    ? `[hayaweb] ${values.type} — ${values.name} さま`
    : `[hayaweb] Inquiry: ${values.type} — ${values.name}`;
  const lines: string[] = isJa
    ? ([
        "以下の内容でお問い合わせを送信します。",
        "",
        `お名前: ${values.name}`,
        `メール: ${values.email}`,
        values.company ? `会社/組織: ${values.company}` : null,
        `相談カテゴリ: ${values.type}`,
        values.budget ? `想定予算: ${values.budget}` : null,
        values.schedule ? `想定スケジュール: ${values.schedule}` : null,
        values.source ? `知ったきっかけ: ${values.source}` : null,
        "",
        "── ご相談内容 ──",
        values.message,
        "",
        "（送信元: hayaweb.jp Contact フォーム）",
      ].filter(Boolean) as string[])
    : ([
        "Sending the following inquiry.",
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.company ? `Company: ${values.company}` : null,
        `Inquiry type: ${values.type}`,
        values.budget ? `Budget: ${values.budget}` : null,
        values.schedule ? `Schedule: ${values.schedule}` : null,
        values.source ? `Source: ${values.source}` : null,
        "",
        "── Message ──",
        values.message,
        "",
        "(Sent from the hayaweb.jp contact form)",
      ].filter(Boolean) as string[]);

  const body = lines.join("\n");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-8 md:grid-cols-2">{children}</div>;
}

type FieldBase = {
  name: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  error?: string;
  placeholder?: string;
};

function Field({
  name,
  label,
  type = "text",
  required,
  optional,
  requiredLabel,
  optionalLabel,
  error,
  placeholder,
  autoComplete,
}: FieldBase & {
  type?: "text" | "email";
  autoComplete?: string;
}) {
  return (
    <div>
      <FieldLabel
        name={name}
        label={label}
        required={required}
        optional={optional}
        requiredLabel={requiredLabel}
        optionalLabel={optionalLabel}
      />
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "block w-full border-b bg-transparent py-3 text-base outline-none transition-colors",
          "placeholder:text-faint",
          "focus:border-foreground",
          error ? "border-red-500" : "border-foreground/20",
        )}
      />
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </div>
  );
}

function TextareaField({ name, label, required, requiredLabel, error, placeholder }: FieldBase) {
  return (
    <div>
      <FieldLabel name={name} label={label} required={required} requiredLabel={requiredLabel} />
      <textarea
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        rows={8}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "block w-full resize-y border-b bg-transparent py-3 text-base leading-relaxed outline-none transition-colors",
          "placeholder:text-faint",
          "focus:border-foreground",
          error ? "border-red-500" : "border-foreground/20",
        )}
      />
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </div>
  );
}

function SelectField({
  name,
  label,
  required,
  optional,
  requiredLabel,
  optionalLabel,
  options,
  selectLabel,
  error,
}: FieldBase & {
  options: readonly { value: string; label: string }[];
  selectLabel: string;
}) {
  return (
    <div>
      <FieldLabel
        name={name}
        label={label}
        required={required}
        optional={optional}
        requiredLabel={requiredLabel}
        optionalLabel={optionalLabel}
      />
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          defaultValue=""
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={cn(
            "block w-full appearance-none border-b bg-transparent py-3 pr-8 text-base outline-none transition-colors",
            "focus:border-foreground",
            error ? "border-red-500" : "border-foreground/20",
          )}
        >
          <option value="" disabled>
            {selectLabel}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-faint"
        >
          ↓
        </span>
      </div>
      {error ? <FieldError id={`${name}-error`} message={error} /> : null}
    </div>
  );
}

function FieldLabel({
  name,
  label,
  required,
  optional,
  requiredLabel,
  optionalLabel,
}: {
  name: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
}) {
  return (
    <label
      htmlFor={name}
      className="mb-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
    >
      <span>{label}</span>
      {required ? (
        <span className="text-foreground/60">{requiredLabel}</span>
      ) : optional ? (
        <span className="text-faint">{optionalLabel}</span>
      ) : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-red-600"
    >
      ! {message}
    </p>
  );
}

function SuccessPanel() {
  const { t } = useLocale();
  return (
    <div className="border-t border-subtle pt-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        {t.contact.form.successLabel}
      </p>
      <h2 className="mt-8 text-3xl md:text-4xl font-medium tracking-tight leading-tight">
        <Phrases text={t.contact.form.successTitle} />
      </h2>
      <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-foreground/85">
        {t.contact.form.successDesc}
      </p>
    </div>
  );
}
