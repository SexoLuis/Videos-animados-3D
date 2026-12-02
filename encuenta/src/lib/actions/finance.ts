"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getProfile, requireUser } from "@/lib/auth/session";
import { formatShort, isISODate, todayIn } from "@/lib/dates";
import { fieldErrors } from "@/lib/validation/auth";
import {
  amountToMinor,
  movementSchema,
  occurrenceSchema,
  plannedItemSchema,
  reserveSchema,
  settleSchema,
} from "@/lib/validation/finance";
import { formatMoney, isCurrencyCode, money, parseAmount, type CurrencyCode } from "@/lib/money";
import type { FormState } from "@/app/(app)/configuracion/actions";

const entries = (fd: FormData) =>
  Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

function refresh() {
  for (const p of ["/inicio", "/movimientos", "/ingresos", "/obligaciones", "/calendario", "/configuracion"]) revalidatePath(p);
}

type DbError = { code?: string; message?: string; hint?: string | null };

/** Traduce errores de la base de datos a mensajes claros (los nuestros ya vienen en español). */
function dbMessage(error: DbError, currency?: CurrencyCode): string {
  if (error.code === "23505") return "Ese pago ya está registrado para esa fecha.";
  if (error.code === "P0001" && error.hint && currency && /^-?\d+$/.test(error.hint)) {
    const free = Number(error.hint);
    return free > 0
      ? `No hay suficiente dinero libre en esa cuenta. Puedes apartar hasta ${formatMoney(money(free, currency))}.`
      : "Esa cuenta no tiene dinero libre para apartar.";
  }
  if ((error.code === "22023" || error.code === "P0001" || error.code === "42501") && error.message) return error.message + ".";
  return "No se pudo guardar. Intenta de nuevo.";
}

async function accountCurrency(accountId: string): Promise<CurrencyCode | null> {
  const { supabase } = await requireUser();
  const { data } = await supabase
    .from("financial_accounts")
    .select("currency, is_archived")
    .eq("id", accountId)
    .maybeSingle();
  return data && !data.is_archived && isCurrencyCode(data.currency) ? data.currency : null;
}

// ---------------------------------------------------------------- Movimientos

export async function createMovementAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = movementSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const cur = await accountCurrency(d.accountId);
  if (!cur) return { fields: { accountId: "Elige una cuenta." } };
  const amt = amountToMinor(d.amount, cur);
  if (!amt.ok) return { fields: { amount: amt.error } };

  const { error } = await supabase.from("transactions").insert({
    account_id: d.accountId,
    kind: d.kind,
    amount_minor: d.kind === "gasto" ? -amt.value : amt.value,
    currency: cur,
    occurred_on: d.occurredOn,
    category: d.category,
    description: d.description,
  });
  if (error) return { error: dbMessage(error) };
  refresh();
  const label = d.kind === "gasto" ? "Gasto" : "Ingreso";
  const amountText = formatMoney(money(amt.value, cur));
  const profile = await getProfile();
  if (d.occurredOn > todayIn(profile.timezone)) {
    return {
      ok: true,
      message:
        d.kind === "gasto"
          ? `Gasto de ${amountText} programado para el ${formatShort(d.occurredOn)}. Tu saldo no cambia hasta ese día; ya no cuenta como disponible.`
          : `Ingreso de ${amountText} programado para el ${formatShort(d.occurredOn)}. No cuenta hasta ese día.`,
      nonce: Date.now(),
    };
  }
  return { ok: true, message: `${label} de ${amountText} registrado.`, nonce: Date.now() };
}

export async function deleteMovementAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("transactions").delete().eq("id", id.data);
  refresh();
}

// ---------------------------------------------------------------- Pagos e ingresos programados

export async function savePlannedItemAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = plannedItemSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const amt = amountToMinor(d.amount, d.currency);
  if (!amt.ok) return { fields: { amount: amt.error } };
  if (d.accountId) {
    const cur = await accountCurrency(d.accountId);
    if (!cur) return { fields: { accountId: "Elige una cuenta." } };
    if (cur !== d.currency) return { fields: { accountId: `Esa cuenta está en ${cur}; el monto está en ${d.currency}.` } };
  }
  const row = {
    direction: d.direction,
    name: d.name,
    category: d.category,
    amount_minor: amt.value,
    currency: d.currency,
    frequency: d.frequency as "mensual",
    start_on: d.startOn,
    end_on: d.endOn,
    account_id: d.accountId,
    priority: d.priority,
    is_essential: d.direction === "pago" ? d.isEssential : true,
    notes: d.notes,
  };
  const { error } = d.id
    ? await supabase.from("planned_items").update(row).eq("id", d.id)
    : await supabase.from("planned_items").insert(row);
  if (error) return { error: dbMessage(error) };
  refresh();
  return { ok: true, message: d.id ? "Cambios guardados." : `“${d.name}” agregado.`, nonce: Date.now() };
}

export async function togglePlannedItemAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("planned_items").update({ is_active: fd.get("active") === "true" }).eq("id", id.data);
  refresh();
}

export async function deletePlannedItemAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("planned_items").delete().eq("id", id.data);
  refresh();
}

async function itemCurrency(itemId: string): Promise<CurrencyCode | null> {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("planned_items").select("currency").eq("id", itemId).maybeSingle();
  return data && isCurrencyCode(data.currency) ? data.currency : null;
}

export async function reserveAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = reserveSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const cur = await itemCurrency(d.itemId);
  if (!cur) return { error: "Pago no encontrado." };
  const amt = amountToMinor(d.amount, cur);
  if (!amt.ok) return { fields: { amount: amt.error } };
  const { error } = await supabase.rpc("set_reservation", {
    p_item_id: d.itemId,
    p_due_on: d.dueOn,
    p_account_id: d.accountId,
    p_amount_minor: amt.value,
  });
  if (error) return { error: dbMessage(error, cur) };
  refresh();
  return { ok: true, message: `Apartaste ${formatMoney(money(amt.value, cur))}.`, nonce: Date.now() };
}

export async function releaseReservationAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const parsed = occurrenceSchema.safeParse(entries(fd));
  if (!parsed.success) return;
  const { data } = await supabase
    .from("reservations")
    .select("account_id")
    .eq("planned_item_id", parsed.data.itemId)
    .eq("due_on", parsed.data.dueOn)
    .eq("status", "activa")
    .maybeSingle();
  if (!data) return;
  await supabase.rpc("set_reservation", {
    p_item_id: parsed.data.itemId,
    p_due_on: parsed.data.dueOn,
    p_account_id: data.account_id,
    p_amount_minor: 0,
  });
  refresh();
}

export async function settleAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = settleSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const cur = await itemCurrency(d.itemId);
  if (!cur) return { error: "Registro no encontrado." };
  const accCur = await accountCurrency(d.accountId);
  if (accCur !== cur) return { fields: { accountId: `Elige una cuenta en ${cur}.` } };
  const amt = amountToMinor(d.amount, cur);
  if (!amt.ok) return { fields: { amount: amt.error } };
  const { error } = await supabase.rpc("settle_planned_item", {
    p_item_id: d.itemId,
    p_due_on: d.dueOn,
    p_account_id: d.accountId,
    p_amount_minor: amt.value,
    p_occurred_on: d.occurredOn,
  });
  if (error) return { error: dbMessage(error, cur) };
  refresh();
  return { ok: true, message: "Registrado.", nonce: Date.now() };
}

export async function skipOccurrenceAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const parsed = occurrenceSchema.safeParse(entries(fd));
  if (!parsed.success) return;
  if (fd.get("undo") === "true") {
    await supabase.from("planned_item_skips").delete().eq("item_id", parsed.data.itemId).eq("due_on", parsed.data.dueOn);
  } else {
    // Si había dinero apartado, se libera antes de omitir.
    const { data } = await supabase
      .from("reservations")
      .select("account_id")
      .eq("planned_item_id", parsed.data.itemId)
      .eq("due_on", parsed.data.dueOn)
      .eq("status", "activa")
      .maybeSingle();
    if (data) {
      await supabase.rpc("set_reservation", {
        p_item_id: parsed.data.itemId,
        p_due_on: parsed.data.dueOn,
        p_account_id: data.account_id,
        p_amount_minor: 0,
      });
    }
    await supabase.from("planned_item_skips").insert({ item_id: parsed.data.itemId, due_on: parsed.data.dueOn });
  }
  refresh();
}

// ---------------------------------------------------------------- Planificar cheque

const planLinesSchema = z
  .array(z.object({ itemId: z.string().uuid(), dueOn: z.string().refine(isISODate), amount: z.string().max(30) }))
  .max(200);

export async function applyPlanAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const accountId = z.string().uuid().safeParse(fd.get("accountId"));
  if (!accountId.success) return { error: "Elige una cuenta." };
  const cur = await accountCurrency(accountId.data);
  if (!cur) return { error: "Elige una cuenta." };
  let raw: unknown;
  try {
    raw = JSON.parse(String(fd.get("lines") ?? "[]"));
  } catch {
    return { error: "Plan inválido." };
  }
  const parsed = planLinesSchema.safeParse(raw);
  if (!parsed.success) return { error: "Plan inválido." };

  const lines: { item_id: string; due_on: string; add_minor: number }[] = [];
  let total = 0;
  for (const l of parsed.data) {
    if (!l.amount.trim() || l.amount.trim() === "0") continue;
    let value: number;
    try {
      value = parseAmount(l.amount, cur);
    } catch (e) {
      return { error: (e as Error).message };
    }
    if (value === 0) continue;
    total += value;
    lines.push({ item_id: l.itemId, due_on: l.dueOn, add_minor: value });
  }
  if (!lines.length) return { error: "No hay nada que apartar." };

  const { error } = await supabase.rpc("apply_reservation_plan", { p_account_id: accountId.data, p_lines: lines });
  if (error) return { error: dbMessage(error, cur) };
  refresh();
  revalidatePath("/planificar");
  // La propuesta cambia tras apartar; el aviso se muestra en la página recargada.
  redirect(`/planificar?cuenta=${accountId.data}&aplicado=${total}&pagos=${lines.length}`);
}
