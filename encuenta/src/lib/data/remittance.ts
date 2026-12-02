import "server-only";
import { requireUser } from "@/lib/auth/session";
import { parseAmount } from "@/lib/money";
import type { Quote } from "@/lib/finance/remittance";

/** Cotizaciones guardadas por el usuario en los últimos 30 días (USD → MXN). */
export async function loadQuotes(): Promise<Quote[]> {
  const { supabase } = await requireUser();
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const { data, error } = await supabase
    .from("remittance_quotes")
    .select("*")
    .eq("send_currency", "USD")
    .eq("receive_currency", "MXN")
    .gte("quoted_at", since)
    .order("quoted_at", { ascending: false })
    .limit(50);
  if (error) throw new Error("No se pudieron cargar tus cotizaciones.");
  return (data ?? []).map((r) => ({
    id: r.id,
    provider: r.provider,
    source: r.source,
    payMinor: r.pay_minor,
    feeMinor: r.fee_minor,
    receiveMinor: r.receive_minor,
    quotedAt: r.quoted_at,
    note: r.note,
  }));
}

export function wiseConfigured(): boolean {
  return Boolean(process.env.WISE_API_TOKEN && process.env.WISE_PROFILE_ID);
}

export type WiseResult = { ok: true; quote: Quote } | { ok: false; reason: string };

/**
 * Cotización en vivo con la API oficial de Wise, usando el token del propio usuario
 * (WISE_API_TOKEN y WISE_PROFILE_ID, solo en el servidor). Si falla, no se muestra ninguna cifra.
 */
export async function loadWiseQuote(payMinor: number): Promise<WiseResult> {
  const token = process.env.WISE_API_TOKEN;
  const profile = process.env.WISE_PROFILE_ID;
  if (!token || !profile) return { ok: false, reason: "pendiente de integración" };
  if (!/^\d+$/.test(profile)) return { ok: false, reason: "WISE_PROFILE_ID no es válido" };
  const base = process.env.WISE_API_URL === "sandbox" ? "https://api.sandbox.transferwise.tech" : "https://api.wise.com";
  try {
    const res = await fetch(`${base}/v3/profiles/${profile}/quotes`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ sourceCurrency: "USD", targetCurrency: "MXN", sourceAmount: payMinor / 100, targetAmount: null }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, reason: res.status === 401 || res.status === 403 ? "token rechazado" : "no respondió" };
    const json = (await res.json()) as {
      paymentOptions?: { disabled?: boolean; payIn?: string; payOut?: string; sourceAmount?: number; targetAmount?: number; fee?: { total?: number } }[];
    };
    const opts = (json.paymentOptions ?? []).filter((o) => !o.disabled && typeof o.sourceAmount === "number" && typeof o.targetAmount === "number");
    const pick = opts.find((o) => o.payIn === "BANK_TRANSFER" && o.payOut === "BANK_TRANSFER") ?? opts[0];
    if (!pick) return { ok: false, reason: "sin opciones disponibles" };
    const pay = parseAmount(pick.sourceAmount!.toFixed(2), "USD");
    const receive = parseAmount(pick.targetAmount!.toFixed(2), "MXN");
    const fee = typeof pick.fee?.total === "number" ? parseAmount(pick.fee.total.toFixed(2), "USD") : null;
    if (pay <= 0 || receive <= 0) return { ok: false, reason: "respuesta inválida" };
    return {
      ok: true,
      quote: {
        id: "wise-live",
        provider: "Wise",
        source: "wise_api",
        payMinor: pay,
        feeMinor: fee,
        receiveMinor: receive,
        quotedAt: new Date().toISOString(),
        note: `${pick.payIn ?? ""} → ${pick.payOut ?? ""}`.trim(),
      },
    };
  } catch {
    return { ok: false, reason: "no respondió" };
  }
}
