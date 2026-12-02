"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveGoalAction } from "@/lib/actions/phase4";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import type { AccountOption } from "@/components/finance/types";

export function GoalForm({ accounts }: { accounts: AccountOption[] }) {
  const [state, action] = useActionState<FormState, FormData>(saveGoalAction, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state.nonce, state.ok]);
  if (!accounts.length) return <p className="text-sm text-muted">Primero agrega una cuenta en Configuración.</p>;
  return (
    <form ref={ref} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="¿Para qué ahorras?" htmlFor="g-name" error={state.fields?.name} hint="Ej.: Fondo de emergencia, Viaje">
          <Input id="g-name" name="name" maxLength={60} autoComplete="off" />
        </Field>
        <Field label="Meta" htmlFor="g-target" error={state.fields?.target}>
          <Input id="g-target" name="target" inputMode="decimal" placeholder="0.00" autoComplete="off" />
        </Field>
        <Field label="¿Dónde lo guardas?" htmlFor="g-account" error={state.fields?.accountId} hint="La moneda es la de la cuenta.">
          <Select id="g-account" name="accountId">
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.name} · {a.currency}</option>
            ))}
          </Select>
        </Field>
        <Field label="¿Para cuándo? (opcional)" htmlFor="g-date" error={state.fields?.targetDate}>
          <Input id="g-date" name="targetDate" type="date" />
        </Field>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">Crear meta</SubmitButton>
    </form>
  );
}
