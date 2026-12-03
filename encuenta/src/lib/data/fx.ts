import "server-only";
import { cache } from "react";
import { requireUser } from "@/lib/auth/session";
import { addDays, isISODate } from "@/lib/dates";
import { parseBanxicoSeries, parseFrankfurterSeries, type RatePoint } from "@/lib/finance/fx-history";
import { parseRateText, type FxRate } from "@/lib/finance/fx";
import { getUserContext } from "./finance";

/**
 * Tipo de cambio USD→MXN de fuentes oficiales (nunca inventado):
 *   1. Banco de México, serie SF43718 (FIX), si existe BANXICO_TOKEN en el servidor.
 *   2. Banco Central Europeo vía api.frankfurter.dev (sin clave).
 * Se guarda en caché 6 horas. Si ninguna responde, se devuelve null y la app
 * muestra "pendiente" en lugar de un número.
 */
const REVALIDATE = 60 * 60 * 6;
// Solo para pruebas locales se puede apuntar a otro servidor; en producción no se define.
const ECB_BASE = process.env.FX_ECB_BASE_URL || "https://api.frankfurter.dev";

async function fromBanxico(token: string): Promise<FxRate | null> {
  const res = await fetch("https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/oportuno", {
    headers: { "Bmx-Token": token, Accept: "application/json" },
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) return null;
  const text = await res.text();
  // {"bmx":{"series":[{"idSerie":"SF43718","datos":[{"fecha":"02/12/2026","dato":"17.1234"}]}]}}
  const m = /"fecha"\s*:\s*"(\d{2})\/(\d{2})\/(\d{4})"\s*,\s*"dato"\s*:\s*"([\d.,]+)"/.exec(text);
  if (!m) return null;
  const date = `${m[3]}-${m[2]}-${m[1]}`;
  if (!isISODate(date)) return null;
  return { base: "USD", quote: "MXN", ratePpm: parseRateText(m[4]), date, source: "banxico" };
}

async function fromECB(): Promise<FxRate | null> {
  const res = await fetch(`${ECB_BASE}/v1/latest?base=USD&symbols=MXN`, {
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) return null;
  const text = await res.text();
  // {"amount":1.0,"base":"USD","date":"2026-12-02","rates":{"MXN":17.1234}} — se lee el número como texto.
  const rate = /"MXN"\s*:\s*([\d.]+)/.exec(text)?.[1];
  const date = /"date"\s*:\s*"(\d{4}-\d{2}-\d{2})"/.exec(text)?.[1];
  if (!rate || !date || !isISODate(date)) return null;
  return { base: "USD", quote: "MXN", ratePpm: parseRateText(rate), date, source: "bce" };
}

export const loadAutoRate = cache(async (): Promise<FxRate | null> => {
  const token = process.env.BANXICO_TOKEN;
  try {
    if (token) {
      const r = await fromBanxico(token);
      if (r) return r;
    }
    return await fromECB();
  } catch {
    return null;
  }
});

export const loadManualRate = cache(async (): Promise<FxRate | null> => {
  const { supabase } = await requireUser();
  const { data } = await supabase
    .from("manual_exchange_rates")
    .select("*")
    .eq("base", "USD")
    .eq("quote", "MXN")
    .order("rate_on", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!data) return null;
  return { base: "USD", quote: "MXN", ratePpm: data.rate_ppm, date: data.rate_on, source: "manual", note: data.note };
});

/** El tipo de cambio que el usuario eligió usar (automático o el suyo). */
export const loadRate = cache(async (): Promise<FxRate | null> => {
  const { profile } = await getUserContext();
  if (profile.fx_source === "manual") return (await loadManualRate()) ?? (await loadAutoRate());
  return (await loadAutoRate()) ?? (await loadManualRate());
});

export function hasBanxicoToken() {
  return Boolean(process.env.BANXICO_TOKEN);
}

/**
 * Historial oficial USD→MXN de los últimos ~45 días (días hábiles publicados).
 * Banxico si hay token; si no, Banco Central Europeo. Sin datos → null (la app dice "pendiente").
 */
export const loadRateHistory = cache(async (): Promise<{ points: RatePoint[]; source: "banxico" | "bce" } | null> => {
  const { today } = await getUserContext();
  const from = addDays(today, -45);
  try {
    const token = process.env.BANXICO_TOKEN;
    if (token) {
      const res = await fetch(`https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/${from}/${today}`, {
        headers: { "Bmx-Token": token, Accept: "application/json" },
        next: { revalidate: REVALIDATE },
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const points = parseBanxicoSeries(await res.text());
        if (points.length >= 2) return { points, source: "banxico" };
      }
    }
    const res = await fetch(`${ECB_BASE}/v1/${from}..${today}?base=USD&symbols=MXN`, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const points = parseFrankfurterSeries(await res.text());
    return points.length >= 2 ? { points, source: "bce" } : null;
  } catch {
    return null;
  }
});
