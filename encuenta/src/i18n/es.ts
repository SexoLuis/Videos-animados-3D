/**
 * Textos en español. Para agregar un idioma, crear un archivo con la misma
 * forma (Dictionary) y registrarlo en src/i18n/index.ts.
 */
export const es = {
  brand: { name: "EnCuenta", tagline: "Tu dinero, siempre en cuenta." },
  nav: {
    inicio: "Inicio",
    movimientos: "Movimientos",
    ingresos: "Mis ingresos",
    obligaciones: "Mis obligaciones",
    planificar: "Planificar cheque",
    deudas: "Deudas",
    ahorros: "Ahorros",
    reportes: "Reportes",
    transferencias: "Transferencias",
    calendario: "Calendario",
    simulador: "Simulador",
    configuracion: "Configuración",
    mas: "Más",
    salir: "Cerrar sesión",
  },
  money: {
    total: "Dinero total",
    totalHint: "Saldo registrado en tus cuentas",
    committed: "Comprometido",
    committedHint: "Apartado para pagos y metas",
    available: "Disponible",
    availableHint: "Lo que puedes gastar sin afectar tus pagos",
  },
  auth: {
    genericError: "No pudimos completar la operación. Intenta de nuevo.",
    invalidCredentials: "Correo o contraseña incorrectos.",
    notConfigured: "La conexión con Supabase aún no está configurada.",
  },
} as const;

export type Dictionary = typeof es;
