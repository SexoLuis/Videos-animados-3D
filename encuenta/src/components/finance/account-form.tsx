"use client";

import { useActionState, useEffect, useRef } from "react";
import { createAccountAction, type FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { ACCOUNT_KINDS } from "@/lib/validation/settings";
import { CURRENCIES, CURRENCY_CODES, type CurrencyCode } from "@/lib/money";

export function AccountForm({ defaultCurrency, compact = false }: { defaultCurrency: CurrencyCode; compact?: boolean }) {
  const [state, action] = useActionState<FormState, FormData>(createAccountAction, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.nonce, state.ok]);

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Nombre de la cuenta" htmlFor="acc-name" error={state.fields?.name} hint="Ej.: Chase, Efectivo, BBVA">
          <Input id="acc-name" name="name" required maxLength={60} autoComplete="off" />
        </Field>
        <Field label="Tipo" htmlFor="acc-kind">
          <Select id="acc-kind" name="kind" defaultValue="banco">
            {ACCOUNT_KINDS.map((k) => (
              <option key={k.value} value={k.value}>{k.label}</option>
            ))}
          </Select>
        </Field>
        <Field label="Moneda" htmlFor="acc-currency" error={state.fields?.currency}>
          <Select id="acc-currency" name="currency" defaultValue={defaultCurrency}>
            {CURRENCY_CODES.map((c) => (
              <option key={c} value={c}>{c} · {CURRENCIES[c].nameEs}</option>
            ))}
          </Select>
        </Field>
        <Field label="Saldo actual" htmlFor="acc-balance" error={state.fields?.balance} hint="Lo que hay hoy en esa cuenta.">
          <Input id="acc-balance" name="balance" inputMode="decimal" placeholder="0.00" required autoComplete="off" />
        </Field>
      </div>
      <SubmitButton pendingLabel="Agregando…" className="self-start">Agregar cuenta</SubmitButton>
    </form>
  );
}
