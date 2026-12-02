"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { accountSchema, balanceUpdateSchema, profileSchema } from "@/lib/validation/settings";
import { fieldErrors, type FieldErrors } from "@/lib/validation/auth";
import { THEME_COOKIE } from "@/lib/theme";

export type FormState = { ok?: boolean; error?: string; fields?: FieldErrors; message?: string; nonce?: number };

const entries = (fd: FormData) =>
  Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

export async function updateProfileAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  const parsed = profileSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: d.fullName,
      primary_currency: d.primaryCurrency,
      country_code: d.countryCode,
      timezone: d.timezone,
      planning_mode: d.planningMode,
      upcoming_window_days: d.upcomingWindowDays,
      theme: d.theme,
      onboarded_at: new Date().toISOString(),
    })
    .eq("id", user.id);
  if (error) return { error: "No se pudo guardar tu perfil. Intenta de nuevo." };

  (await cookies()).set(THEME_COOKIE, d.theme, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  revalidatePath("/", "layout");
  return { ok: true, message: "Perfil actualizado.", nonce: Date.now() };
}

export async function createAccountAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = accountSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const d = parsed.data;
  const { error } = await supabase.from("financial_accounts").insert({
    name: d.name,
    kind: d.kind as "banco",
    currency: d.currency,
    opening_balance_minor: d.balanceMinor,
  });
  if (error) {
    if (error.code === "23505") return { fields: { name: "Ya tienes una cuenta con ese nombre." } };
    return { error: "No se pudo crear la cuenta. Intenta de nuevo." };
  }
  revalidatePath("/inicio");
  revalidatePath("/configuracion");
  return { ok: true, message: `Cuenta “${d.name}” agregada.`, nonce: Date.now() };
}

export async function updateBalanceAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = balanceUpdateSchema.safeParse(entries(fd));
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  // RLS garantiza que solo se actualicen cuentas propias; si no es tuya, 0 filas.
  const { data, error } = await supabase
    .from("financial_accounts")
    .update({ opening_balance_minor: parsed.data.balanceMinor })
    .eq("id", parsed.data.id)
    .select("id");
  if (error || !data?.length) return { error: "No se pudo actualizar el saldo." };
  revalidatePath("/inicio");
  revalidatePath("/configuracion");
  return { ok: true, message: "Saldo actualizado.", nonce: Date.now() };
}

export async function archiveAccountAction(fd: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await supabase.from("financial_accounts").update({ is_archived: true }).eq("id", id.data);
  revalidatePath("/inicio");
  revalidatePath("/configuracion");
}
