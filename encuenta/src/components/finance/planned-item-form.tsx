"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { savePlannedItemAction } from "@/lib/actions/finance";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/finance/categories";
import { FREQUENCIES } from "@/lib/finance/schedule";
import type { PlannedItem } from "@/lib/finance/occurrences";
import { CURRENCY_CODES, toDecimalString, type CurrencyCode } from "@/lib/money";
import type { AccountOption } from "./types";

export function PlannedItemForm({
  direction,
  accounts,
  primary,
  today,
  item,
  onDone,
}: {
  direction: "pago" | "ingreso";
  accounts: AccountOption[];
  primary: CurrencyCode;
  today: string;
  item?: PlannedItem;
  onDone?: () => void;
}) {
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await savePlannedItemAction(prev, fd);
    if (r.ok) onDone?.();
    return r;
  }, {});
  const [currency, setCurrency] = useState<CurrencyCode>(item?.currency ?? primary);
  const formRef = useRef<HTMLFormElement>(null);
  const categories = direction === "pago" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const sameCurrency = accounts.filter((a) => a.currency === currency);
  const p = item ? `e-${item.id.slice(0, 8)}-` : `n-${direction}-`;
  const pago = direction === "pago";

  useEffect(() => {
    if (state.ok && !item) formRef.current?.reset();
  }, [state.nonce, state.ok, item]);

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message && !item ? <FormMessage tone="success">{state.message}</FormMessage> : null}
      <input type="hidden" name="direction" value={direction} />
      {item ? <input type="hidden" name="id" value={item.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" htmlFor={`${p}name`} error={state.fields?.name} hint={pago ? "Ej.: Renta, Luz, Envío a mamá" : "Ej.: Cheque del trabajo"}>
          <Input id={`${p}name`} name="name" maxLength={60} defaultValue={item?.name} autoComplete="off" />
        </Field>
        <Field label="Categoría" htmlFor={`${p}category`} error={state.fields?.category}>
          <Select id={`${p}category`} name="category" defaultValue={item?.category ?? categories[0].value}>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </Select>
        </Field>
        <Field label={pago ? "Cantidad" : "Cantidad estimada"} htmlFor={`${p}amount`} error={state.fields?.amount}>
          <Input
            id={`${p}amount`}
            name="amount"
            inputMode="decimal"
            placeholder="0.00"
            defaultValue={item ? toDecimalString(item.amountMinor, item.currency) : undefined}
            autoComplete="off"
          />
        </Field>
        <Field label="Moneda" htmlFor={`${p}currency`} error={state.fields?.currency}>
          <Select id={`${p}currency`} name="currency" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCY_CODES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </Field>
        <Field label="¿Cada cuánto?" htmlFor={`${p}frequency`}>
          <Select id={`${p}frequency`} name="frequency" defaultValue={item?.frequency ?? (pago ? "mensual" : "cada_2_semanas")}>
            {FREQUENCIES.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </Select>
        </Field>
        <Field
          label={pago ? "Próxima fecha de pago" : "Próxima fecha de cobro"}
          htmlFor={`${p}start`}
          error={state.fields?.startOn}
          hint="Desde esta fecha se repite."
        >
          <Input id={`${p}start`} name="startOn" type="date" defaultValue={item?.startOn ?? today} />
        </Field>
        <Field label={pago ? "Se paga desde (opcional)" : "Llega a (opcional)"} htmlFor={`${p}account`} error={state.fields?.accountId}>
          <Select id={`${p}account`} name="accountId" defaultValue={item?.accountId ?? ""} key={currency}>
            <option value="">Sin cuenta fija</option>
            {sameCurrency.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </Select>
        </Field>
        <Field label="Termina (opcional)" htmlFor={`${p}end`} error={state.fields?.endOn} hint="Déjalo vacío si no tiene fin.">
          <Input id={`${p}end`} name="endOn" type="date" defaultValue={item?.endOn ?? ""} />
        </Field>
        {pago ? (
          <>
            <Field label="Prioridad" htmlFor={`${p}priority`}>
              <Select id={`${p}priority`} name="priority" defaultValue={item?.priority ?? "media"}>
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </Select>
            </Field>
            <label className="flex items-center gap-3 self-end rounded-xl border border-line px-3.5 py-3 text-[15px]">
              <input
                type="checkbox"
                name="isEssential"
                defaultChecked={item?.isEssential ?? true}
                className="h-5 w-5 accent-[var(--accent-ink)]"
              />
              Es obligatorio (no se puede dejar de pagar)
            </label>
          </>
        ) : null}
        <Field label="Notas (opcional)" htmlFor={`${p}notes`} className="sm:col-span-2">
          <Input id={`${p}notes`} name="notes" maxLength={280} defaultValue={item?.notes ?? ""} autoComplete="off" />
        </Field>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">
        {item ? "Guardar cambios" : pago ? "Agregar pago" : "Agregar ingreso"}
      </SubmitButton>
    </form>
  );
}
