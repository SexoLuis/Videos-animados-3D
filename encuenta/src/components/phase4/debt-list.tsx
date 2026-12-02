"use client";

import { useActionState, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { deleteDebtAction, payDebtAction } from "@/lib/actions/phase4";
import type { FormState } from "@/app/(app)/configuracion/actions";
import type { Debt } from "@/lib/data/finance";
import type { Payoff } from "@/lib/finance/debt";
import { formatMonth } from "@/lib/dates";
import { MoneyText } from "@/components/ui/money";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import type { AccountOption } from "@/components/finance/types";
import type { CurrencyCode } from "@/lib/money";
import { DebtForm, DEBT_KINDS } from "./debt-form";

export type DebtView = { debt: Debt; payoff: Payoff | null; rank: number | null };

export function DebtList({ rows, accounts, primary, today }: { rows: DebtView[]; accounts: AccountOption[]; primary: CurrencyCode; today: string }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => (
        <DebtRowItem key={r.debt.id} row={r} accounts={accounts.filter((a) => a.currency === r.debt.currency)} primary={primary} today={today} />
      ))}
    </ul>
  );
}

function PayoffText({ p, currency }: { p: Payoff | null; currency: CurrencyCode }) {
  if (!p) return <>Agrega la tasa y el pago mínimo para estimar cuándo terminas.</>;
  if (p.status === "pagada") return <>¡Pagada!</>;
  if (p.status === "nunca")
    return (
      <span className="text-danger">
        Con el pago mínimo no baja: el interés del mes (<MoneyText amountMinor={p.firstMonthInterestMinor} currency={currency} />) es igual o mayor.
      </span>
    );
  return (
    <>
      Pagando el mínimo terminas en <b className="text-ink">{p.months} {p.months === 1 ? "mes" : "meses"}</b> ({formatMonth(p.finishOn.slice(0, 7))}) y pagas{" "}
      <MoneyText amountMinor={p.totalInterestMinor} currency={currency} className="font-semibold text-ink" /> de interés aprox.
    </>
  );
}

function DebtRowItem({ row, accounts, primary, today }: { row: DebtView; accounts: AccountOption[]; primary: CurrencyCode; today: string }) {
  const { debt } = row;
  const [mode, setMode] = useState<null | "pagar" | "editar" | "eliminar">(null);
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await payDebtAction(prev, fd);
    if (r.ok) setMode(null);
    return r;
  }, {});
  const total = debt.balance_minor + debt.paid_minor;
  const pct = total > 0 ? Math.round((debt.paid_minor * 100) / total) : 0;
  const kind = DEBT_KINDS.find((k) => k.value === debt.kind)?.label ?? "Deuda";
  const p = `pay-${debt.id.slice(0, 8)}-`;

  return (
    <li className="py-4 first:pt-0 last:pb-0" data-testid="debt-row">
      {state.ok && state.message ? <div className="mb-3"><FormMessage tone="success">{state.message}</FormMessage></div> : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <span className="truncate">{debt.name}</span>
            {row.rank === 1 ? <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning">Paga esta primero</span> : null}
          </p>
          <p className="text-[13px] text-muted">
            {kind}
            {debt.apr_bp != null ? ` · ${(debt.apr_bp / 100).toFixed(2)}% anual` : ""}
            {debt.min_payment_minor != null ? <> · mínimo <MoneyText amountMinor={debt.min_payment_minor} currency={debt.currency} /></> : null}
            {debt.due_day ? ` · día ${debt.due_day}` : ""}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <MoneyText amountMinor={debt.balance_minor} currency={debt.currency} className="font-semibold" />
          <div className="flex">
            <button type="button" onClick={() => setMode(mode === "editar" ? null : "editar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink" aria-label={`Editar ${debt.name}`}>
              <Pencil size={16} />
            </button>
            <button type="button" onClick={() => setMode("eliminar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger" aria-label={`Eliminar ${debt.name}`}>
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`Pagado ${pct}%`}>
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-[13px] text-muted">
        Pagado <MoneyText amountMinor={debt.paid_minor} currency={debt.currency} className="font-semibold text-ink" /> ({pct}%)
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-muted"><PayoffText p={row.payoff} currency={debt.currency} /></p>

      {debt.balance_minor > 0 && mode !== "pagar" ? (
        <Button type="button" size="sm" variant="secondary" className="mt-3" onClick={() => setMode("pagar")}>Registrar pago</Button>
      ) : null}

      {mode === "pagar" ? (
        <form action={action} className="mt-3 flex flex-col gap-3 rounded-xl border border-line p-4" noValidate>
          {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
          <input type="hidden" name="debtId" value={debt.id} />
          {accounts.length ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Cantidad" htmlFor={`${p}amount`} error={state.fields?.amount}>
                <Input id={`${p}amount`} name="amount" inputMode="decimal" placeholder="0.00" autoComplete="off" />
              </Field>
              <Field label="Desde la cuenta" htmlFor={`${p}acc`} error={state.fields?.accountId}>
                <Select id={`${p}acc`} name="accountId">
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Fecha" htmlFor={`${p}date`} error={state.fields?.occurredOn}>
                <Input id={`${p}date`} name="occurredOn" type="date" defaultValue={today} />
              </Field>
            </div>
          ) : (
            <p className="text-sm text-muted">Necesitas una cuenta en {debt.currency} para registrar el pago.</p>
          )}
          <div className="flex gap-2">
            {accounts.length ? <SubmitButton size="sm" pendingLabel="Guardando…">Guardar pago</SubmitButton> : null}
            <Button type="button" size="sm" variant="ghost" onClick={() => setMode(null)}>Cancelar</Button>
          </div>
        </form>
      ) : null}

      {mode === "editar" ? (
        <div className="mt-3 rounded-xl border border-line p-4">
          <DebtForm primary={primary} debt={debt} onDone={() => setMode(null)} />
        </div>
      ) : null}
      {mode === "eliminar" ? (
        <form action={deleteDebtAction} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={debt.id} />
          <p className="min-w-0 flex-1 text-ink">¿Eliminar “{debt.name}”? Los pagos que ya hiciste se quedan en tus movimientos y su pago mínimo se pausa.</p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setMode(null)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
