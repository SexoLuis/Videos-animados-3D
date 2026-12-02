import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import type { ProfileRow } from "@/lib/database.types";

/**
 * Capa de acceso a datos de sesión. Toda página o acción privada pasa por aquí:
 * no basta con el proxy, cada acción vuelve a verificar al usuario.
 */
export const requireUser = cache(async () => {
  if (!isSupabaseConfigured()) redirect("/ingresar");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/ingresar");
  return { supabase, user: data.user };
});

export const getProfile = cache(async (): Promise<ProfileRow> => {
  const { supabase, user } = await requireUser();
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (error || !data) {
    throw new Error("No se pudo cargar tu perfil. Intenta de nuevo en un momento.");
  }
  return data;
});
