import { requireUser } from "@/lib/auth/session";

/** Descarga de todos tus datos en JSON (derecho de acceso). Solo los tuyos: RLS lo garantiza. */
const TABLES = [
  "profiles",
  "financial_accounts",
  "transactions",
  "planned_items",
  "planned_item_skips",
  "reservations",
  "debts",
  "savings_goals",
  "goal_contributions",
  "manual_exchange_rates",
  "remittance_quotes",
  "activity_log",
] as const;

export async function GET() {
  const { supabase, user } = await requireUser();
  const out: Record<string, unknown> = {
    app: "EnCuenta",
    exported_at: new Date().toISOString(),
    email: user.email,
    note: "Las cantidades están en centavos (amount_minor). 12345 = 123.45.",
  };
  for (const t of TABLES) {
    const { data, error } = await supabase.from(t).select("*").limit(50000);
    if (error) return new Response("No se pudieron exportar tus datos.", { status: 500 });
    out[t] = data;
  }
  const date = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify(out, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="encuenta-mis-datos-${date}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
