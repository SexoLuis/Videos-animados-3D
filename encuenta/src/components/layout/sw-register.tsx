"use client";

import { useEffect } from "react";

/** Registra el service worker (solo en producción) para que EnCuenta sea instalable como PWA. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      /* Si falla, la app funciona igual sin modo instalable. */
    });
  }, []);
  return null;
}
