import { z } from "zod";

// Single source of truth for inquiry type / source values.
// Labels are provided by i18n dictionary (contact.form.inquiryTypes, contact.form.sources).
export const inquiryTypeValues = ["engagement", "project", "spot", "other"] as const;
export const sourceValues = ["search", "sns", "referral", "other"] as const;

const optional = (max: number) =>
  z
    .string()
    .max(max, `${max} chars max`)
    .optional()
    .or(z.literal(""));

export const contactSchema = z.object({
  name: z.string().trim().min(1, "required").max(80, "80 chars max"),
  email: z
    .string()
    .trim()
    .min(1, "required")
    .email("invalid email"),
  company: optional(200),
  type: z.enum(inquiryTypeValues, {
    message: "required",
  }),
  message: z
    .string()
    .trim()
    .min(10, "min 10 chars")
    .max(4000, "4000 chars max"),
  budget: optional(200),
  schedule: optional(200),
  source: z.enum(sourceValues).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
