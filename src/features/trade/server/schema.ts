import {
  CHECK_MAX_LENGTH,
  MAX_TEMPLATE_ITEMS,
  MAX_TRADE_CHECKS,
  normalizeText,
  sameText,
} from "@/lib/checklist";
import { z } from "zod";

// These are API schemas (the stored shape), not the form schemas. The server re-checks every
// rule the UI enforces, and computes riskAmount itself instead of trusting the client.
const httpsUrl = z
  .url()
  .refine((u) => u.startsWith("https://"), "لینک باید با https شروع بشه");

export const IdSchema = z.object({ id: z.uuid() });

const checkText = z
  .string()
  .transform(normalizeText)
  .refine(
    (s) => s.length >= 1 && s.length <= CHECK_MAX_LENGTH,
    `بین ۱ تا ${CHECK_MAX_LENGTH} کاراکتر`,
  );

const noDuplicates = (items: string[]) =>
  items.every((t, i) => items.findIndex((o) => sameText(o, t)) === i);

export const TradeCheckSchema = z.object({
  text: checkText,
  checked: z.boolean(),
  custom: z.boolean(),
});

export const ChecklistTemplateSchema = z
  .array(checkText)
  .max(MAX_TEMPLATE_ITEMS)
  .refine(noDuplicates, "موارد تکراری وجود داره");

export const CreateTradeSchema = z
  .object({
    pair: z
      .string()
      .trim()
      .min(1)
      .transform((s) => s.toUpperCase()),
    side: z.enum(["long", "short"]),
    entry: z.number().positive(),
    stop: z.number().positive(),
    target: z.number().positive().optional(),
    size: z.number().positive(),
    riskPct: z.number().positive(),
    fees: z.number().min(0).default(0),
    strategy: z.string().trim().optional(),
    timeframe: z.string().trim().optional(),
    notes: z.string().optional(),
    imageUrl: httpsUrl.optional(),
    openedAt: z.coerce.date(),
    checks: z
      .array(TradeCheckSchema)
      .max(MAX_TRADE_CHECKS)
      .refine(
        (items) => noDuplicates(items.map((c) => c.text)),
        "موارد تکراری وجود داره",
      )
      .default([]),
  })

  .superRefine((v, ctx) => {
    const long = v.side === "long";
    if (long ? v.stop >= v.entry : v.stop <= v.entry) {
      ctx.addIssue({
        code: "custom",
        path: ["stop"],
        message: "حد ضرر در سمت اشتباهی از قیمت ورود قرار گرفته",
      });
    }
    if (
      v.target !== undefined &&
      (long ? v.target <= v.entry : v.target >= v.entry)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["target"],
        message: "حد سود در سمت اشتباهی از قیمت ورود قرار گرفته",
      });
    }
  });
export type CreateTradeInput = z.infer<typeof CreateTradeSchema>;

export const CreateCloseSchema = z.object({
  percent: z.number().positive().max(100), // % of the ORIGINAL position
  price: z.number().positive(),
  reason: z.enum(["stop", "target", "manual"]),
  fees: z.number().min(0).default(0),
  mistake: z.string().optional(),
  note: z.string().optional(),
  imageUrl: httpsUrl.optional(),
  closedAt: z.coerce.date(),
});
export type CreateCloseInput = z.infer<typeof CreateCloseSchema>;
