"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, publicEnv } from "@/lib/env";
import { safeNextPath } from "@/lib/routes";
import {
  fieldErrors,
  newPasswordSchema,
  resetRequestSchema,
  signInSchema,
  signUpSchema,
  type FieldErrors,
} from "@/lib/validation/auth";
import { t } from "@/i18n";

export type AuthState = { error?: string; success?: string; fields?: FieldErrors; values?: Record<string, string> };

const notConfigured: AuthState = { error: t.auth.notConfigured };

function str(fd: FormData, key: string) {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}

export async function signInAction(_: AuthState, fd: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = signInSchema.safeParse({ email: str(fd, "email"), password: str(fd, "password") });
  const values = { email: str(fd, "email") };
  if (!parsed.success) return { fields: fieldErrors(parsed.error), values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (error.code === "email_not_confirmed") {
      return { error: "Confirma tu correo antes de ingresar. Revisa tu bandeja de entrada.", values };
    }
    // Mensaje genérico: no revela si el correo existe.
    return { error: t.auth.invalidCredentials, values };
  }
  redirect(safeNextPath(str(fd, "next")));
}

export async function signUpAction(_: AuthState, fd: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return notConfigured;
  const raw = {
    fullName: str(fd, "fullName"),
    email: str(fd, "email"),
    password: str(fd, "password"),
    confirm: str(fd, "confirm"),
  };
  const values = { fullName: raw.fullName, email: raw.email };
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) return { fields: fieldErrors(parsed.error), values };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${publicEnv.siteUrl}/auth/confirm?next=/inicio`,
    },
  });
  if (error) {
    if (error.code === "weak_password") return { fields: { password: "Esa contraseña es demasiado débil o común." }, values };
    if (error.code === "over_email_send_rate_limit") return { error: "Demasiados intentos. Espera unos minutos.", values };
    // Para no revelar si el correo ya existe, se responde igual que en el éxito.
    if (error.code !== "user_already_exists") return { error: t.auth.genericError, values };
  }
  if (data?.session) redirect("/inicio"); // Proyecto sin confirmación por correo.
  return {
    success: `Te enviamos un enlace a ${parsed.data.email}. Ábrelo para activar tu cuenta.`,
  };
}

export async function requestResetAction(_: AuthState, fd: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = resetRequestSchema.safeParse({ email: str(fd, "email") });
  if (!parsed.success) return { fields: fieldErrors(parsed.error), values: { email: str(fd, "email") } };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${publicEnv.siteUrl}/auth/confirm?next=/restablecer`,
  });
  // Misma respuesta exista o no la cuenta.
  return { success: "Si existe una cuenta con ese correo, recibirás un enlace para crear una nueva contraseña." };
}

export async function updatePasswordAction(_: AuthState, fd: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = newPasswordSchema.safeParse({ password: str(fd, "password"), confirm: str(fd, "confirm") });
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { error: "El enlace expiró. Solicita uno nuevo." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (error.code === "same_password") return { fields: { password: "Usa una contraseña distinta a la anterior." } };
    if (error.code === "weak_password") return { fields: { password: "Esa contraseña es demasiado débil o común." } };
    return { error: t.auth.genericError };
  }
  redirect("/inicio?aviso=contrasena");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/ingresar");
}
