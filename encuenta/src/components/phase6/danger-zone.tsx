"use client";

import { useActionState, useState } from "react";
import { Download } from "lucide-react";
import { deleteAccountAction } from "@/lib/actions/phase6";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";

export function DataCard() {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState<FormState, FormData>(deleteAccountAction, {});
  return (
    <Card id="mis-datos">
      <CardHeader title="Tus datos" />
      <a
        href="/configuracion/mis-datos"
        className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm font-semibold text-ink hover:bg-line"
        download
      >
        <Download size={16} /> Descargar mis datos
      </a>
      <p className="mt-2 text-xs text-muted">Un archivo con todo lo que has registrado.</p>

      <div className="mt-5 border-t border-line pt-4">
        {!open ? (
          <Button type="button" variant="danger" size="sm" onClick={() => setOpen(true)}>Eliminar mi cuenta</Button>
        ) : (
          <form action={action} className="flex flex-col gap-3 rounded-xl bg-danger-bg p-4" noValidate>
            {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
            <p className="text-sm text-ink">
              Se borran para siempre tu cuenta y todos tus datos: cuentas, movimientos, pagos, deudas, metas y cotizaciones. No se puede deshacer.
              Si quieres, descarga tus datos antes.
            </p>
            <Field label="Escribe ELIMINAR para confirmar" htmlFor="del-confirm" error={state.fields?.confirm}>
              <Input id="del-confirm" name="confirm" autoComplete="off" autoCapitalize="characters" />
            </Field>
            <div className="flex gap-2">
              <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar todo</SubmitButton>
              <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            </div>
          </form>
        )}
      </div>
    </Card>
  );
}
