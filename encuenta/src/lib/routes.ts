export const PROTECTED_PREFIXES = [
  "/inicio",
  "/movimientos",
  "/ingresos",
  "/obligaciones",
  "/planificar",
  "/deudas",
  "/ahorros",
  "/reportes",
  "/transferencias",
  "/calendario",
  "/simulador",
  "/configuracion",
  "/restablecer",
];

export const AUTH_ROUTES = ["/ingresar", "/registro", "/recuperar"];

/** Evita redirecciones abiertas: solo rutas internas. */
export function safeNextPath(next: unknown, fallback = "/inicio"): string {
  if (typeof next !== "string") return fallback;
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  return next;
}
