"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import type { FormState } from "@/app/(app)/configuracion/actions";

export async function deleteAccountAction(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const confirm = String(fd.get("confirm") ?? "").trim();
  if (confirm !== "ELIMINAR") return { fields: { confirm: "Escribe ELIMINAR en mayúsculas para confirmar." } };
  const { error } = await supabase.rpc("delete_my_account", { p_confirm: confirm });
  if (error) return { error: "No se pudo eliminar la cuenta. Intenta de nuevo." };
  await supabase.auth.signOut();
  redirect("/?cuenta=eliminada");
}
