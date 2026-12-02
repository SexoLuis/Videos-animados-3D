"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { saveDebtAction } from "@/lib/actions/phase4";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { CURRENCY_CODES, toDecimalString, type CurrencyCode } from "@/lib/money";
import type { Debt } from "@/lib/data/finance";

export const DEBT_KINDS = [
  { value: "tarjeta", label: "Tarjeta de crédito" },
  { value: "prestamo", label: "Préstamo" },
  { value: "auto", label: "Carro" },
  { value: "personal", label: "Préstamo de alguien" },
  { value: "otro", label: "Otra" },
] as const;

export function DebtForm({ primary, debt, onDone }: { primary: CurrencyCode; debt?: Debt; onDone?: () => void }) {
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await saveDebtAction(prev, fd);
    if (r.ok) onDone?.();
    return r;
  }, {});
  const [currency, setCurrency] = useState<CurrencyCode>(debt?.currency ?? primary);
  const ref = useRef<HTMLFormElement>(null);
  const p = debt ? `d-${debt.id.slice(0, 8)}-` : "d-new-";
  useEffect(() => {
    if (state.ok && !debt) ref.current?.reset();
  }, [state.nonce, state.ok, debt]);

  return (
    <form ref={ref} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message && !debt ? <FormMessage tone="success">{state.message}</FormMessage> : null}
      {debt ? <input type="hidden" name="id" value={debt.id} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" htmlFor={`${p}name`} error={state.fields?.name} hint="Ej.: Tarjeta Chase, Préstamo carro">
          <Input id={`${p}name`} name="name" maxLength={60} defaultValue={debt?.name} autoComplete="off" />
        </Field>
        <Field label="Tipo" htmlFor={`${p}kind`}>
          <Select id={`${p}kind`} name="kind" defaultValue={debt?.kind ?? "tarjeta"}>
            {DEBT_KINDS.map((k) => (
              <option key={k.value} value={k.value}>{k.label}</option>
            ))}
          </Select>
        </Field>
        <Field label="¿Cuánto debes hoy?" htmlFor={`${p}balance`} error={state.fields?.balance}>
          <Input id={`${p}balance`} name="balance" inputMode="decimal" placeholder="0.00" autoComplete="off"
            defaultValue={debt ? toDecimalString(debt.balance_minor, debt.currency) : undefined} />
        </Field>
        <Field label="Moneda" htmlFor={`${p}currency`} error={state.fields?.currency}>
          <Select id={`${p}currency`} name="currency" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} disabled={!!debt}>
            {CURRENCY_CODES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
          {debt ? <input type="hidden" name="currency" value={debt.currency} /> : null}
        </Field>
        <Field label="Tasa de interés anual % (opcional)" htmlFor={`${p}apr`} error={state.fields?.apr} hint="Viene en tu estado de cuenta (APR o CAT).">
          <Input id={`${p}apr`} name="apr" inputMode="decimal" placeholder="24.99" autoComplete="off"
            defaultValue={debt?.apr_bp != null ? (debt.apr_bp / 100).toFixed(2) : undefined} />
        </Field>
        <Field label="Pago mínimo al mes (opcional)" htmlFor={`${p}min`} error={state.fields?.minPayment}>
          <Input id={`${p}min`} name="minPayment" inputMode="decimal" placeholder="0.00" autoComplete="off"
            defaultValue={debt?.min_payment_minor != null ? toDecimalString(debt.min_payment_minor, debt.currency) : undefined} />
        </Field>
        <Field label="Día de pago (opcional)" htmlFor={`${p}day`} error={state.fields?.dueDay} hint="Del 1 al 31.">
          <Input id={`${p}day`} name="dueDay" inputMode="numeric" placeholder="15" autoComplete="off" defaultValue={debt?.due_day ?? undefined} />
        </Field>
        {!debt ? (
          <label className="flex items-center gap-3 self-end rounded-xl border border-line px-3.5 py-3 text-[15px]">
            <input type="checkbox" name="addToObligations" defaultChecked className="h-5 w-5 accent-[var(--accent-ink)]" />
            Agregar el pago mínimo a mis obligaciones
          </label>
        ) : null}
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">{debt ? "Guardar cambios" : "Agregar deuda"}</SubmitButton>
    </form>
  );
}
