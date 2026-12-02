"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getProfile, requireUser } from "@/lib/auth/session";
import { isISODate, todayIn } from "@/lib/dates";
import { formatMoney, money, parseAmount } from "@/lib/money";
import type { FormState } from "@/app/(app)/configuracion/actions";

function amount(text: FormDataEntryValue | null, cur: "USD" | "MXN") {
  try {
    const v = parseAmount(String(text ?? ""), cur);
    return v > 0 ? { value: v } : { error: "Debe ser mayor a cero." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function saveQuoteAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const fields: Record<string, string> = {};
  const provider = String(fd.get("provider") ?? "").trim();
  if (!provider) fields.provider = "¿Qué servicio es?";
  else if (provider.length > 40) fields.provider = "Máximo 40 caracteres.";
  const pay = amount(fd.get("pay"), "USD");
  if ("error" in pay) fields.pay = pay.error!;
  const receive = amount(fd.get("receive"), "MXN");
  if ("error" in receive) fields.receive = receive.error!;
  let fee: number | null = null;
  const feeText = String(fd.get("fee") ?? "").trim();
  if (feeText) {
    try {
      fee = parseAmount(feeText, "USD");
      if (fee < 0) fields.fee = "No puede ser negativa.";
    } catch (e) {
      fields.fee = (e as Error).message;
    }
  }
  if (!fields.pay && !fields.fee && fee !== null && "value" in pay && fee >= pay.value!)
    fields.fee = "La comisión debe ser menor que el total que pagas.";
  if (Object.keys(fields).length) return { fields };
  const note = String(fd.get("note") ?? "").trim().slice(0, 80) || null;

  const { error } = await supabase.from("remittance_quotes").insert({
    provider,
    send_currency: "USD",
    receive_currency: "MXN",
    pay_minor: (pay as { value: number }).value,
    fee_minor: fee,
    receive_minor: (receive as { value: number }).value,
    note,
  });
  if (error) return { error: "No se pudo guardar la cotización." };
  revalidatePath("/transferencias");
  return { ok: true, message: `Cotización de ${provider} guardada.`, nonce: Date.now() };
}

export async function deleteQuoteAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("remittance_quotes").delete().eq("id", id.data);
  revalidatePath("/transferencias");
}

/** "Ya lo envié": registra el gasto real en tu cuenta en dólares (categoría Envíos). */
export async function recordSentAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const accountId = z.string().uuid().safeParse(fd.get("accountId"));
  if (!accountId.success) return { fields: { accountId: "Elige la cuenta." } };
  const provider = String(fd.get("provider") ?? "").trim().slice(0, 40) || "Envío";
  const pay = amount(fd.get("pay"), "USD");
  if ("error" in pay) return { fields: { pay: pay.error! } };
  const profile = await getProfile();
  const date = String(fd.get("occurredOn") ?? "") || todayIn(profile.timezone);
  if (!isISODate(date)) return { fields: { occurredOn: "Fecha inválida." } };
  const { error } = await supabase.from("transactions").insert({
    account_id: accountId.data,
    kind: "gasto",
    amount_minor: -pay.value!,
    currency: "USD",
    occurred_on: date,
    category: "envios",
    description: `Envío por ${provider}`,
  });
  if (error) return { error: error.message ? error.message + "." : "No se pudo registrar." };
  for (const p of ["/transferencias", "/inicio", "/movimientos", "/reportes"]) revalidatePath(p);
  return { ok: true, message: `Registrado: envío de ${formatMoney(money(pay.value!, "USD"))} por ${provider}.`, nonce: Date.now() };
}
