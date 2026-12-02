"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveQuoteAction } from "@/lib/actions/phase5";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { PROVIDERS } from "@/lib/finance/remittance";

export function QuoteForm() {
  const [state, action] = useActionState<FormState, FormData>(saveQuoteAction, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state.nonce, state.ok]);
  return (
    <form ref={ref} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}
      <p className="text-[13.5px] leading-relaxed text-muted">
        Abre la app del servicio, pide una cotización y copia aquí los números que te muestra.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Servicio" htmlFor="q-provider" error={state.fields?.provider}>
          <Input id="q-provider" name="provider" list="q-providers" maxLength={40} autoComplete="off" placeholder="Ej.: Remitly" />
          <datalist id="q-providers">
            {PROVIDERS.map((p) => (
              <option key={p.id} value={p.name} />
            ))}
          </datalist>
        </Field>
        <Field label="Pagas en total (USD)" htmlFor="q-pay" error={state.fields?.pay} hint="Con comisión incluida.">
          <Input id="q-pay" name="pay" inputMode="decimal" placeholder="0.00" autoComplete="off" />
        </Field>
        <Field label="Recibe tu familia (MXN)" htmlFor="q-receive" error={state.fields?.receive}>
          <Input id="q-receive" name="receive" inputMode="decimal" placeholder="0.00" autoComplete="off" />
        </Field>
        <Field label="Comisión (USD, opcional)" htmlFor="q-fee" error={state.fields?.fee}>
          <Input id="q-fee" name="fee" inputMode="decimal" placeholder="0.00" autoComplete="off" />
        </Field>
        <Field label="Nota (opcional)" htmlFor="q-note" className="sm:col-span-2" hint="Ej.: depósito a cuenta, recoger en tienda">
          <Input id="q-note" name="note" maxLength={80} autoComplete="off" />
        </Field>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">Guardar cotización</SubmitButton>
    </form>
  );
}
