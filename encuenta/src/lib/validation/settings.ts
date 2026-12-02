import { z } from "zod";
import { CURRENCY_CODES, parseAmount, type CurrencyCode } from "@/lib/money";

export const COUNTRIES = [
  { code: "US", name: "Estados Unidos" },
  { code: "MX", name: "México" },
  { code: "GT", name: "Guatemala" },
  { code: "SV", name: "El Salvador" },
  { code: "HN", name: "Honduras" },
  { code: "CO", name: "Colombia" },
  { code: "CA", name: "Canadá" },
  { code: "ES", name: "España" },
] as const;

export const COMMON_TIMEZONES = [
  { id: "America/New_York", label: "Este (Nueva York, Miami)" },
  { id: "America/Chicago", label: "Centro EE. UU. (Chicago, Houston, Dallas)" },
  { id: "America/Denver", label: "Montaña (Denver)" },
  { id: "America/Phoenix", label: "Arizona (Phoenix)" },
  { id: "America/Los_Angeles", label: "Pacífico (Los Ángeles)" },
  { id: "America/Mexico_City", label: "Centro de México (CDMX, Guadalajara)" },
  { id: "America/Tijuana", label: "Pacífico de México (Tijuana)" },
  { id: "America/Cancun", label: "Sureste de México (Cancún)" },
  { id: "America/Guatemala", label: "Guatemala / Centroamérica" },
  { id: "America/Bogota", label: "Colombia (Bogotá)" },
  { id: "Europe/Madrid", label: "España (Madrid)" },
] as const;

export const ACCOUNT_KINDS = [
  { value: "banco", label: "Cuenta bancaria" },
  { value: "efectivo", label: "Efectivo" },
  { value: "digital", label: "Billetera digital" },
  { value: "ahorro", label: "Cuenta de ahorro" },
  { value: "otro", label: "Otra" },
] as const;

const currency = z.enum(CURRENCY_CODES as [CurrencyCode, ...CurrencyCode[]], { message: "Moneda no soportada." });

function isValidTimeZone(tz: string) {
  try {
    new Intl.DateTimeFormat("es", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export const profileSchema = z.object({
  fullName: z.string().trim().max(120).optional().transform((v) => (v ? v : null)),
  primaryCurrency: currency,
  countryCode: z.enum(COUNTRIES.map((c) => c.code) as [string, ...string[]], { message: "Elige un país." }),
  timezone: z.string().max(64).refine(isValidTimeZone, "Zona horaria inválida."),
  planningMode: z.enum(["progresivo", "completo", "mixto"]),
  upcomingWindowDays: z.coerce.number().int().min(1).max(90),
  theme: z.enum(["system", "light", "dark"]),
});

/** Cuenta de dinero. El saldo llega como texto y se convierte a centavos sin floats. */
export const accountSchema = z
  .object({
    name: z.string().trim().min(1, "Ponle un nombre.").max(60),
    kind: z.enum(ACCOUNT_KINDS.map((k) => k.value) as [string, ...string[]]),
    currency,
    balance: z.string().trim().min(1, "Escribe el saldo actual."),
  })
  .transform((d, ctx) => {
    try {
      return { ...d, balanceMinor: parseAmount(d.balance, d.currency, { allowNegative: true }) };
    } catch (e) {
      ctx.addIssue({ code: "custom", path: ["balance"], message: (e as Error).message });
      return z.NEVER;
    }
  });

export const balanceUpdateSchema = z
  .object({ id: z.string().uuid(), currency, balance: z.string().trim().min(1, "Escribe el saldo.") })
  .transform((d, ctx) => {
    try {
      return { id: d.id, balanceMinor: parseAmount(d.balance, d.currency, { allowNegative: true }) };
    } catch (e) {
      ctx.addIssue({ code: "custom", path: ["balance"], message: (e as Error).message });
      return z.NEVER;
    }
  });
