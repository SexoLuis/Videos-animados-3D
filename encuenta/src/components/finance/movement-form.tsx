"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { createMovementAction } from "@/lib/actions/finance";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/finance/categories";
import { cx } from "@/components/ui/cx";
import type { AccountOption } from "./types";

export function MovementForm({
  accounts,
  today,
  defaultKind = "gasto",
}: {
  accounts: AccountOption[];
  today: string;
  defaultKind?: "gasto" | "ingreso";
}) {
  const [state, action] = useActionState<FormState, FormData>(createMovementAction, {});
  const [kind, setKind] = useState<"gasto" | "ingreso">(defaultKind);
  const [accountId, setAccountId] = useState(accounts[0]?.id ?? "");
  const formRef = useRef<HTMLFormElement>(null);
  const currency = accounts.find((a) => a.id === accountId)?.currency;
  const categories = kind === "gasto" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  useEffect(() => {
    if (!state.ok) return;
    const form = formRef.current;
    if (!form) return;
    (form.elements.namedItem("amount") as HTMLInputElement).value = "";
    (form.elements.namedItem("description") as HTMLInputElement).value = "";
  }, [state.nonce, state.ok]);

  if (!accounts.length) {
    return <p className="text-sm text-muted">Primero agrega una cuenta en Configuración para registrar movimientos.</p>;
  }

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}

      <div role="radiogroup" aria-label="Tipo de movimiento" className="grid grid-cols-2 gap-1 rounded-full bg-surface-2 p-1">
        {(["gasto", "ingreso"] as const).map((k) => (
          <label
            key={k}
            className={cx(
              "flex h-10 cursor-pointer items-center justify-center rounded-full text-[15px] font-semibold transition-colors",
              kind === k ? "bg-surface text-ink shadow-card" : "text-muted",
            )}
          >
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
            {k === "gasto" ? "Gasto" : "Ingreso"}
          </label>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={`Cantidad${currency ? ` (${currency})` : ""}`} htmlFor="mv-amount" error={state.fields?.amount}>
          <Input id="mv-amount" name="amount" inputMode="decimal" placeholder="0.00" autoComplete="off" aria-invalid={!!state.fields?.amount || undefined} />
        </Field>
        <Field label={kind === "gasto" ? "Pagaste desde" : "Entró a"} htmlFor="mv-account" error={state.fields?.accountId}>
          <Select id="mv-account" name="accountId" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.name} · {a.currency}</option>
            ))}
          </Select>
        </Field>
        <Field label="Categoría" htmlFor="mv-category" error={state.fields?.category}>
          <Select id="mv-category" name="category" key={kind} defaultValue={categories[0].value}>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </Select>
        </Field>
        <Field
          label="Fecha"
          htmlFor="mv-date"
          error={state.fields?.occurredOn}
          hint="Si eliges una fecha futura, se aplica a tu saldo ese día."
        >
          <Input id="mv-date" name="occurredOn" type="date" defaultValue={today} max="2100-12-31" />
        </Field>
        <Field label="Nota (opcional)" htmlFor="mv-desc" className="sm:col-span-2">
          <Input id="mv-desc" name="description" maxLength={120} placeholder={kind === "gasto" ? "Ej.: súper del sábado" : "Ej.: cheque semanal"} autoComplete="off" />
        </Field>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">
        {kind === "gasto" ? "Registrar gasto" : "Registrar ingreso"}
      </SubmitButton>
    </form>
  );
}
