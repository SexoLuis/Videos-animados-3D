import { z } from "zod";
import { isISODate } from "@/lib/dates";
import { CURRENCY_CODES, parseAmount, type CurrencyCode } from "@/lib/money";
import { EXPENSE_VALUES, INCOME_VALUES } from "@/lib/finance/categories";
import { FREQUENCIES } from "@/lib/finance/schedule";

const uuid = z.string().uuid("Elige una opción válida.");
const date = z.string().refine(isISODate, "Fecha inválida.");
const optionalDate = z
  .string()
  .optional()
  .transform((v) => (v ? v : null))
  .refine((v) => v === null || isISODate(v), "Fecha inválida.");
const currency = z.enum(CURRENCY_CODES as [CurrencyCode, ...CurrencyCode[]], { message: "Moneda no soportada." });
const amountText = z.string().trim().min(1, "Escribe la cantidad.");

/** Convierte una cantidad escrita a centavos (positiva) o devuelve el mensaje de error. */
export function amountToMinor(text: string, cur: CurrencyCode): { ok: true; value: number } | { ok: false; error: string } {
  try {
    const value = parseAmount(text, cur);
    if (value <= 0) return { ok: false, error: "La cantidad debe ser mayor a cero." };
    return { ok: true, value };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export const movementSchema = z
  .object({
    kind: z.enum(["ingreso", "gasto"]),
    accountId: uuid,
    amount: amountText,
    category: z.string(),
    occurredOn: date,
    description: z.string().trim().max(120).optional().transform((v) => (v ? v : null)),
  })
  .superRefine((d, ctx) => {
    const allowed = d.kind === "gasto" ? EXPENSE_VALUES : INCOME_VALUES;
    if (!allowed.includes(d.category)) ctx.addIssue({ code: "custom", path: ["category"], message: "Elige una categoría." });
  });

export const plannedItemSchema = z
  .object({
    id: z.string().uuid().optional(),
    direction: z.enum(["pago", "ingreso"]),
    name: z.string().trim().min(1, "Ponle un nombre.").max(60),
    category: z.string(),
    amount: amountText,
    currency,
    frequency: z.enum(FREQUENCIES.map((f) => f.value) as [string, ...string[]]),
    startOn: date,
    endOn: optionalDate,
    accountId: z
      .string()
      .optional()
      .transform((v) => (v ? v : null))
      .refine((v) => v === null || z.string().uuid().safeParse(v).success, "Cuenta inválida."),
    priority: z.enum(["alta", "media", "baja"]).default("media"),
    isEssential: z.string().optional().transform((v) => v === "on" || v === "true"),
    notes: z.string().trim().max(280).optional().transform((v) => (v ? v : null)),
  })
  .superRefine((d, ctx) => {
    const allowed = d.direction === "pago" ? EXPENSE_VALUES : INCOME_VALUES;
    if (!allowed.includes(d.category)) ctx.addIssue({ code: "custom", path: ["category"], message: "Elige una categoría." });
    if (d.endOn && d.endOn < d.startOn) ctx.addIssue({ code: "custom", path: ["endOn"], message: "Debe ser después de la primera fecha." });
  });

export const reserveSchema = z.object({ itemId: uuid, dueOn: date, accountId: uuid, amount: amountText });
export const settleSchema = z.object({ itemId: uuid, dueOn: date, accountId: uuid, amount: amountText, occurredOn: date });
export const occurrenceSchema = z.object({ itemId: uuid, dueOn: date });
