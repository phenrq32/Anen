import { MOVEMENT_PERIODS } from "./period";
import { z } from "zod";

const uuid = z.uuid({ message: "generic" });
export const optionalUuid = z
  .union([z.uuid(), z.literal("")])
  .optional()
  .transform((v) => (v ? v : null));
export const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { message: "too_long" })
    .optional()
    .transform((v) => (v ? v : null));
export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "date_invalid" })
  .refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().startsWith(v), {
    message: "date_invalid",
  });
export const optionalDate = z
  .union([isoDate, z.literal("")])
  .optional()
  .transform((v) => (v ? v : null));

export const ACCOUNT_KINDS = ["checking", "savings", "cash", "credit_card", "investment", "other"] as const;
export const TRANSACTION_KINDS = ["income", "expense"] as const;
export const FREQUENCIES = ["weekly", "monthly", "yearly"] as const;
export const COST_KINDS = ["material", "labor", "travel", "equipment", "overhead", "other"] as const;
export const SETTLEMENTS = ["paid", "pending", "partial"] as const;
export const PAYMENT_METHODS = ["transfer", "card", "cash", "direct_debit", "mbway", "pix", "boleto", "check", "other"] as const;

/** Valores monetários chegam como texto e são convertidos com parseAmountInput na ação. */
const amountText = z.string().trim().min(1, { message: "amount_invalid" }).max(32, { message: "amount_invalid" });

export const accountSchema = z.object({
  id: optionalUuid,
  name: z.string().trim().min(1, { message: "name_required" }).max(80, { message: "too_long" }),
  kind: z.enum(ACCOUNT_KINDS, { message: "generic" }),
  currencyCode: z.string().regex(/^[A-Z]{3}$/, { message: "currency_invalid" }),
  openingBalance: z.string().trim().max(32).optional().transform((v) => v || "0"),
});

export const transactionSchema = z.object({
  id: optionalUuid,
  /** Valor de um período (dia, semana ou mês) em vez de um movimento único; vazio = movimento único. */
  period: z
    .union([z.enum(MOVEMENT_PERIODS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : null)),
  kind: z.enum(TRANSACTION_KINDS, { message: "kind_required" }),
  amount: amountText,
  occurredOn: isoDate,
  accountId: uuid,
  categoryId: optionalUuid,
  description: z.string().trim().min(1, { message: "description_required" }).max(200, { message: "too_long" }),
  counterparty: optionalText(120),
  notes: optionalText(1000),
  // Ligações e detalhes (opcionais; o registo rápido não os envia)
  contactId: optionalUuid,
  projectId: optionalUuid,
  costCenterId: optionalUuid,
  costKind: z
    .union([z.enum(COST_KINDS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : null)),
  dueOn: optionalDate,
  /** Imposto incluído no valor (texto; convertido na ação). Vazio = sem separação. */
  tax: z.string().trim().max(32).optional().transform((v) => (v ? v : null)),
  /** paid (omissão), pending ou partial (com o valor já liquidado em `settled`). */
  settlement: z
    .union([z.enum(SETTLEMENTS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : "paid")),
  settled: z.string().trim().max(32).optional().transform((v) => (v ? v : null)),
  paymentMethod: z
    .union([z.enum(PAYMENT_METHODS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : null)),
  documentRef: optionalText(120),
});

export const recurringSchema = z
  .object({
    kind: z.enum(TRANSACTION_KINDS, { message: "kind_required" }),
    amount: amountText,
    accountId: uuid,
    categoryId: optionalUuid,
    description: z.string().trim().min(1, { message: "description_required" }).max(200, { message: "too_long" }),
    frequency: z.enum(FREQUENCIES, { message: "generic" }),
    intervalCount: z.coerce.number().int().min(1).max(12),
    startOn: isoDate,
    endOn: optionalDate,
  })
  .refine((v) => !v.endOn || v.endOn >= v.startOn, { message: "date_invalid", path: ["endOn"] });

export const budgetSchema = z.object({
  categoryId: uuid,
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, { message: "date_invalid" }),
  amount: amountText,
  currencyCode: z.string().regex(/^[A-Z]{3}$/, { message: "currency_invalid" }),
});

export const goalSchema = z.object({
  id: optionalUuid,
  name: z.string().trim().min(1, { message: "name_required" }).max(80, { message: "too_long" }),
  target: amountText,
  saved: z.string().trim().max(32).optional().transform((v) => v || "0"),
  currencyCode: z.string().regex(/^[A-Z]{3}$/, { message: "currency_invalid" }),
  targetDate: optionalDate,
});

export const categorySchema = z.object({
  name: z.string().trim().min(1, { message: "name_required" }).max(60, { message: "too_long" }),
  kind: z.enum(TRANSACTION_KINDS, { message: "kind_required" }),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, { message: "generic" }),
});

export const monthParam = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
  .optional();

export const fixedExpenseSchema = z.object({
  id: optionalUuid,
  name: z.string().trim().min(1, { message: "name_required" }).max(80, { message: "too_long" }),
  amount: amountText,
  categoryId: optionalUuid,
});

export const monthlyPlanSchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, { message: "date_invalid" }),
  salary: amountText,
  reserve: z.string().trim().max(32).optional().transform((v) => v || "0"),
});

const recurringLinks = {
  contactId: optionalUuid,
  projectId: optionalUuid,
  costCenterId: optionalUuid,
  costKind: z
    .union([z.enum(COST_KINDS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : null)),
  generatePending: z
    .string()
    .optional()
    .transform((v) => v === "1" || v === "on"),
  dueDays: z
    .union([z.coerce.number().int({ message: "number_invalid" }).min(0, { message: "number_invalid" }).max(365, { message: "number_invalid" }), z.literal("")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : v)),
};

/** Ligações e geração como pendente, comuns à criação e à edição de recorrentes. */
export const recurringLinksSchema = z.object(recurringLinks);

/** Edição: só o que não altera o calendário (frequência e início ficam fixos). */
export const recurringEditSchema = z
  .object({
    id: z.uuid({ message: "generic" }),
    amount: amountText,
    categoryId: optionalUuid,
    description: z.string().trim().min(1, { message: "description_required" }).max(200, { message: "too_long" }),
    endOn: optionalDate,
    ...recurringLinks,
  });

export const ATTACHMENT_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic"] as const;
export const ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024;

/** Parcelas mensais com fim (Fase 5, §5.6). O valor é texto; a ação converte-o com parseAmountInput. */
const dueDayText = z
  .string()
  .trim()
  .regex(/^\d{1,2}$/, { message: "installment_day_invalid" })
  .transform(Number)
  .refine((n) => n >= 1 && n <= 31, { message: "installment_day_invalid" });

export const installmentPlanSchema = z
  .object({
    kind: z.enum(TRANSACTION_KINDS, { message: "kind_required" }),
    description: z.string().trim().min(1, { message: "description_required" }).max(200, { message: "too_long" }),
    accountId: uuid,
    categoryId: optionalUuid,
    contactId: optionalUuid,
    amountMode: z.enum(["total", "per"], { message: "generic" }),
    amount: amountText,
    endMode: z.enum(["count", "date"], { message: "generic" }),
    count: z.string().trim().optional(),
    endOn: optionalDate,
    dueDay: dueDayText,
    startOn: isoDate,
  })
  .superRefine((v, ctx) => {
    if (v.endMode === "count") {
      const n = Number(v.count);
      if (!/^\d{1,3}$/.test(v.count ?? "") || n < 1 || n > 360) ctx.addIssue({ code: "custom", path: ["count"], message: "installment_count_invalid" });
    } else if (!v.endOn) {
      ctx.addIssue({ code: "custom", path: ["endOn"], message: "date_invalid" });
    } else if (v.endOn < v.startOn) {
      ctx.addIssue({ code: "custom", path: ["endOn"], message: "installment_count_invalid" });
    }
  });

export const installmentUpdateSchema = z
  .object({
    planId: uuid,
    from: z.string().trim().regex(/^\d{1,3}$/, { message: "installment_invalid" }).transform(Number),
    amount: z.string().trim().max(32).optional().transform((v) => (v ? v : null)),
    dueDay: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v ? Number(v) : null))
      .refine((n) => n === null || (Number.isInteger(n) && n >= 1 && n <= 31), { message: "installment_day_invalid" }),
  })
  .refine((v) => v.amount !== null || v.dueDay !== null, { message: "installment_invalid", path: ["amount"] });

/** Dual Workspace · Fase 7: transferência entre espaços (o outro lado escolhe-se na página). */
export const TRANSFER_TYPES = ["owner_withdrawal", "owner_contribution", "reimbursement", "loan", "other"] as const;
export const crossWorkspaceTransferSchema = z.object({
  clientRef: uuid,
  direction: z.enum(["out", "in"], { message: "generic" }),
  /** "PERSONAL:<uuid>" ou "BUSINESS:<uuid>" */
  other: z.string().regex(/^(PERSONAL|BUSINESS):[0-9a-f-]{36}$/, { message: "transfer_invalid" }),
  thisAccountId: uuid,
  otherAccountId: uuid,
  thisCategoryId: optionalUuid,
  otherCategoryId: optionalUuid,
  amount: amountText,
  date: isoDate,
  type: z.enum(TRANSFER_TYPES, { message: "generic" }),
  description: z.string().trim().min(1, { message: "description_required" }).max(200, { message: "too_long" }),
  confirmed: z.literal("1", { message: "transfer_confirm_required" }),
});
