import type { CurrencyCode } from "@/lib/money";

/** Datos mínimos de una cuenta que necesitan los formularios del cliente. */
export type AccountOption = { id: string; name: string; currency: CurrencyCode; freeMinor: number };
