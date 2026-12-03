import { requireUser } from "@/lib/auth/session";
import { loadLiveRate } from "@/lib/data/fx-live";

/** Precio en vivo para la pantalla de Transferencias. Solo con sesión (protege la clave y el límite de consultas). */
export async function GET() {
  await requireUser();
  const live = await loadLiveRate();
  return Response.json(live ?? { error: "pendiente" }, { status: live ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
