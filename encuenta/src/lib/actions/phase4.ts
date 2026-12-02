"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getProfile, requireUser } from "@/lib/auth/session";
import { addMonthsClamped, daysInMonth, isISODate, parts, todayIn, ymd } from "@/lib/dates";
import { formatMoney, isCurrencyCode, money, parseAmount, type CurrencyCode } from "@/lib/money";
import { parseRateText } from "@/lib/finance/fx";
import type { FormState } from "@/app/(app)/configuracion/actions";

const entries = (fd: FormData) =>
  Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

function refresh() {
  for (const p of ["/inicio", "/deudas", "/ahorros", "/reportes", "/movimientos", "/obligaciones", "/configuracion", "/planificar", "/simulador"])
    revalidatePath(p);
}

function amountOrError(text: string | undefined, cur: CurrencyCode, opts: { allowZero?: boolean } = {}) {
  try {
    const v = parseAmount(text ?? "", cur);
    if (v <= 0 && !opts.allowZero) return { error: "La cantidad debe ser mayor a cero." } as const;
    return { value: v } as const;
  } catch (e) {
    return { error: (e as Error).message } as const;
  }
}

function dbMessage(error: { code?: string; message?: string; hint?: string | null }, cur?: CurrencyCode) {
  if (error.code === "P0001" && error.hint && cur && /^\d+$/.test(error.hint)) {
    const free = Number(error.hint);
    return free > 0
      ? `No hay suficiente dinero libre en esa cuenta. Puedes usar hasta ${formatMoney(money(free, cur))}.`
      : "Esa cuenta no tiene dinero libre.";
  }
  if (["22023", "P0001", "42501"].includes(error.code ?? "") && error.message) return error.message + ".";
  return "No se pudo guardar. Intenta de nuevo.";
}

/** "24.99" (%) → 2499 puntos base, sin floats. */
function parseApr(text: string): number | null {
  const s = text.trim().replace("%", "");
  if (!s) return null;
  const m = /^(\d{1,3})(?:\.(\d{1,2}))?$/.exec(s);
  if (!m) throw new Error("Escribe la tasa así: 24.99");
  return Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0"));
}

/** Próxima fecha con ese día del mes (o el último día si el mes es corto), desde hoy. */
function nextDueDate(today: string, day: number): string {
  const { y, m } = parts(today);
  const thisMonth = ymd(y, m, Math.min(day, daysInMonth(y, m)));
  return thisMonth >= today ? thisMonth : addMonthsClamped(ymd(y, m, 1), 1, day);
}

// ----------------------------------------------------------------- Deudas

const debtSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Ponle un nombre.").max(60),
  kind: z.enum(["tarjeta", "prestamo", "auto", "personal", "otro"]),
  currency: z.string().refine(isCurrencyCode, "Moneda no soportada."),
  balance: z.string().trim().min(1, "Escribe cuánto debes."),
  apr: z.string().optional().default(""),
  minPayment: z.string().optional().default(""),
  dueDay: z.string().optional().default(""),
  addToObligations: z.string().optional(),
});

export async function saveDebtAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = debtSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])) };
  const d = parsed.data;
  const cur = d.currency as CurrencyCode;
  const fields: Record<string, string> = {};

  const bal = amountOrError(d.balance, cur, { allowZero: true });
  if ("error" in bal) fields.balance = bal.error!;
  let apr: number | null = null;
  try {
    apr = parseApr(d.apr);
  } catch (e) {
    fields.apr = (e as Error).message;
  }
  let minPayment: number | null = null;
  if (d.minPayment.trim()) {
    const mp = amountOrError(d.minPayment, cur);
    if ("error" in mp) fields.minPayment = mp.error!;
    else minPayment = mp.value;
  }
  const dueDay = d.dueDay ? Number(d.dueDay) : null;
  if (dueDay !== null && !(Number.isInteger(dueDay) && dueDay >= 1 && dueDay <= 31)) fields.dueDay = "Día entre 1 y 31.";
  if (Object.keys(fields).length) return { fields };
  const balance = (bal as { value: number }).value;

  if (d.id) {
    // Editar: el saldo que escribes es lo que debes HOY; se conserva el historial de pagos.
    const { data: current } = await supabase.from("debt_balances").select("paid_minor, currency").eq("id", d.id).maybeSingle();
    if (!current) return { error: "Deuda no encontrada." };
    if (current.currency !== cur) return { fields: { currency: "No se puede cambiar la moneda de una deuda." } };
    const { error } = await supabase
      .from("debts")
      .update({
        name: d.name,
        kind: d.kind,
        opening_balance_minor: balance + current.paid_minor,
        apr_bp: apr,
        min_payment_minor: minPayment,
        due_day: dueDay,
      })
      .eq("id", d.id);
    if (error) return { error: dbMessage(error) };
    refresh();
    return { ok: true, message: "Deuda actualizada.", nonce: Date.now() };
  }

  const { data: debt, error } = await supabase
    .from("debts")
    .insert({ name: d.name, kind: d.kind, currency: cur, opening_balance_minor: balance, apr_bp: apr, min_payment_minor: minPayment, due_day: dueDay })
    .select("id")
    .single();
  if (error || !debt) return { error: dbMessage(error ?? {}) };

  let extra = "";
  if (d.addToObligations === "on" && minPayment && dueDay) {
    const profile = await getProfile();
    const { error: e2 } = await supabase.from("planned_items").insert({
      direction: "pago",
      name: `Pago ${d.name}`,
      category: "deudas",
      amount_minor: minPayment,
      currency: cur,
      frequency: "mensual",
      start_on: nextDueDate(todayIn(profile.timezone), dueDay),
      priority: "alta",
      is_essential: true,
      debt_id: debt.id,
    });
    extra = e2 ? " No se pudo agregar el pago mínimo a tus obligaciones." : " Su pago mínimo ya está en tus obligaciones.";
  }
  refresh();
  return { ok: true, message: `“${d.name}” agregada.${extra}`, nonce: Date.now() };
}

export async function payDebtAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const debtId = z.string().uuid().safeParse(fd.get("debtId"));
  const accountId = z.string().uuid().safeParse(fd.get("accountId"));
  const date = String(fd.get("occurredOn") ?? "");
  if (!debtId.success) return { error: "Deuda no encontrada." };
  if (!accountId.success) return { fields: { accountId: "Elige una cuenta." } };
  if (!isISODate(date)) return { fields: { occurredOn: "Fecha inválida." } };
  const { data: debt } = await supabase.from("debt_balances").select("name, currency, balance_minor").eq("id", debtId.data).maybeSingle();
  if (!debt || !isCurrencyCode(debt.currency)) return { error: "Deuda no encontrada." };
  const amt = amountOrError(String(fd.get("amount") ?? ""), debt.currency);
  if ("error" in amt) return { fields: { amount: amt.error! } };
  if (amt.value > debt.balance_minor) {
    return { fields: { amount: `Debes ${formatMoney(money(debt.balance_minor, debt.currency))}; no pagues de más.` } };
  }
  const { error } = await supabase.from("transactions").insert({
    account_id: accountId.data,
    kind: "gasto",
    amount_minor: -amt.value,
    currency: debt.currency,
    occurred_on: date,
    category: "deudas",
    description: `Pago ${debt.name}`,
    debt_id: debtId.data,
  });
  if (error) return { error: dbMessage(error) };
  refresh();
  return { ok: true, message: `Pago de ${formatMoney(money(amt.value, debt.currency))} registrado.`, nonce: Date.now() };
}

export async function deleteDebtAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  // Los pagos ya hechos se quedan en Movimientos; el pago mínimo programado se pausa.
  await supabase.from("planned_items").update({ is_active: false }).eq("debt_id", id.data);
  await supabase.from("debts").delete().eq("id", id.data);
  refresh();
}

// ----------------------------------------------------------------- Metas de ahorro

export async function saveGoalAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const e = entries(fd);
  const name = (e.name ?? "").trim();
  if (!name) return { fields: { name: "Ponle un nombre." } };
  if (name.length > 60) return { fields: { name: "Máximo 60 caracteres." } };
  const accountId = z.string().uuid().safeParse(e.accountId);
  if (!accountId.success) return { fields: { accountId: "Elige dónde guardas este ahorro." } };
  const { data: acc } = await supabase.from("financial_accounts").select("currency").eq("id", accountId.data).maybeSingle();
  if (!acc || !isCurrencyCode(acc.currency)) return { fields: { accountId: "Elige una cuenta." } };
  const target = amountOrError(e.target, acc.currency);
  if ("error" in target) return { fields: { target: target.error! } };
  const targetDate = e.targetDate ? e.targetDate : null;
  if (targetDate && !isISODate(targetDate)) return { fields: { targetDate: "Fecha inválida." } };

  const { error } = await supabase.from("savings_goals").insert({
    name,
    currency: acc.currency,
    target_minor: target.value,
    target_date: targetDate,
    account_id: accountId.data,
  });
  if (error) return { error: dbMessage(error) };
  refresh();
  return { ok: true, message: `Meta “${name}” creada.`, nonce: Date.now() };
}

export async function contributeAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const goalId = z.string().uuid().safeParse(fd.get("goalId"));
  if (!goalId.success) return { error: "Meta no encontrada." };
  const { data: goal } = await supabase.from("savings_goals").select("currency").eq("id", goalId.data).maybeSingle();
  if (!goal || !isCurrencyCode(goal.currency)) return { error: "Meta no encontrada." };
  const amt = amountOrError(String(fd.get("amount") ?? ""), goal.currency);
  if ("error" in amt) return { fields: { amount: amt.error! } };
  const withdraw = fd.get("mode") === "retirar";
  const profile = await getProfile();
  const { error } = await supabase.rpc("contribute_to_goal", {
    p_goal_id: goalId.data,
    p_amount_minor: withdraw ? -amt.value : amt.value,
    p_on: todayIn(profile.timezone),
  });
  if (error) return { error: dbMessage(error, goal.currency) };
  refresh();
  const text = formatMoney(money(amt.value, goal.currency));
  return { ok: true, message: withdraw ? `Retiraste ${text} de la meta.` : `Apartaste ${text} para tu meta.`, nonce: Date.now() };
}

export async function deleteGoalAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("savings_goals").delete().eq("id", id.data);
  refresh();
}

// ----------------------------------------------------------------- Tipo de cambio

export async function addManualRateAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  let ppm: number;
  try {
    ppm = parseRateText(String(fd.get("rate") ?? ""));
  } catch (e) {
    return { fields: { rate: (e as Error).message } };
  }
  const date = String(fd.get("rateOn") ?? "");
  if (!isISODate(date)) return { fields: { rateOn: "Fecha inválida." } };
  const note = String(fd.get("note") ?? "").trim().slice(0, 80) || null;
  const { error } = await supabase.from("manual_exchange_rates").insert({ base: "USD", quote: "MXN", rate_ppm: ppm, rate_on: date, note });
  if (error) return { error: "No se pudo guardar el tipo de cambio." };
  await supabase.from("profiles").update({ fx_source: "manual" }).eq("id", user.id);
  refresh();
  return { ok: true, message: "Tipo de cambio guardado. Ahora se usa el tuyo.", nonce: Date.now() };
}

export async function setFxSourceAction(fd: FormData): Promise<void> {
  const { supabase, user } = await requireUser();
  const v = fd.get("source");
  if (v !== "auto" && v !== "manual") return;
  await supabase.from("profiles").update({ fx_source: v }).eq("id", user.id);
  refresh();
}
