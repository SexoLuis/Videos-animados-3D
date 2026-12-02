"use client";

import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // No se muestra el detalle técnico al usuario (puede contener información interna).
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <h1 className="font-display text-2xl font-bold">Algo no salió bien</h1>
      <p className="mt-2 text-muted">No pudimos cargar esta sección. Tus datos están a salvo.</p>
      <Button className="mt-6" onClick={reset}>Reintentar</Button>
    </div>
  );
}
