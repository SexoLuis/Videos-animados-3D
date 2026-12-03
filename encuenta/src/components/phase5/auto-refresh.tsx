"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** Vuelve a pedir los datos cada 5 minutos mientras la pantalla está a la vista. */
export function AutoRefresh({ timezone }: { timezone: string }) {
  const router = useRouter();
  const [at, setAt] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-MX", { hour: "numeric", minute: "2-digit", timeZone: timezone });
    const stamp = () => setAt(fmt.format(new Date()));
    const first = setTimeout(stamp, 0);
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      router.refresh();
      stamp();
    }, 5 * 60 * 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [router, timezone]);
  return at ? (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" aria-hidden /> Revisado {at}
    </span>
  ) : null;
}
