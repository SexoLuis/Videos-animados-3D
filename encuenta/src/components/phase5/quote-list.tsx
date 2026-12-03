"use client";

import { useActionState, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Trash2 } from "lucide-react";
import { ProviderBadge } from "./provider-badge";
import { deleteQuoteAction, recordSentAction } from "@/lib/actions/phase5";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { MoneyText } from "@/components/ui/money";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { toDecimalString } from "@/lib/money";
import type { AccountOption } from "@/components/finance/types";

export type QuoteView = {
  id: string;
  provider: string;
  live: boolean;
  payMinor: number;
  feeMinor: number | null;
  receiveMinor: number;
  rateText: string;
  when: string;
  stale: boolean;
  best: boolean;
  bestLabel: string;
  /** Pesos de diferencia contra la mejor cotización vigente (≤ 0), o null si no aplica. */
  vsBestMinor: number | null;
  note?: string | null;
  cost: { mxn: number; usd: number; pct: string } | null;
};

export function QuoteList({ rows, accounts, today }: { rows: QuoteView[]; accounts: AccountOption[]; today: string }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => (
        <Row key={r.id} q={r} accounts={accounts} today={today} />
      ))}
    </ul>
  );
}

function Row({ q, accounts, today }: { q: QuoteView; accounts: AccountOption[]; today: string }) {
  const [mode, setMode] = useState<null | "enviado" | "eliminar">(null);
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await recordSentAction(prev, fd);
    if (r.ok) setMode(null);
    return r;
  }, {});
  const p = `s-${q.id.slice(0, 8)}-`;
  return (
    <li className="py-4 first:pt-0 last:pb-0" data-testid="quote-row">
      {state.ok && state.message ? <div className="mb-3"><FormMessage tone="success">{state.message}</FormMessage></div> : null}
      <div className="flex items-start gap-3">
        <ProviderBadge name={q.provider} size={44} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-1.5 font-semibold">
                <span className="truncate">{q.provider}</span>
                {q.live ? <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10.5px] font-semibold text-ink-2">En vivo · API</span> : null}
              </p>
              <p className="text-[12px] text-muted">{q.live ? "Consultada" : "Copiada por ti"} {q.when}{q.note ? ` · ${q.note}` : ""}</p>
            </div>
            {!q.live ? (
              <button type="button" onClick={() => setMode("eliminar")} className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger" aria-label={`Eliminar cotización de ${q.provider}`}>
                <Trash2 size={16} />
              </button>
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
            <p>
              <span className="block text-[11px] uppercase tracking-[0.06em] text-muted">Recibe</span>
              <MoneyText amountMinor={q.receiveMinor} currency="MXN" className="font-display text-[24px] font-extrabold tracking-[-0.02em]" />
            </p>
            {q.best ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/12 px-2.5 py-1 text-[12.5px] font-semibold text-success">
                <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden /> {q.bestLabel}
              </span>
            ) : q.vsBestMinor !== null && q.vsBestMinor < 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-danger-bg px-2.5 py-1 text-[12.5px] font-semibold text-danger">
                <ArrowDownRight size={14} strokeWidth={2.4} aria-hidden /> <MoneyText amountMinor={q.vsBestMinor} currency="MXN" /> vs. la mejor
              </span>
            ) : null}
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-2 text-[12.5px]">
            <div className="rounded-xl bg-surface-2 px-3 py-2">
              <dt className="text-muted">Pagas</dt>
              <dd className="font-semibold">
                <MoneyText amountMinor={q.payMinor} currency="USD" />
                {q.feeMinor !== null ? <span className="block text-[11px] font-normal text-muted">comisión <MoneyText amountMinor={q.feeMinor} currency="USD" /></span> : null}
              </dd>
            </div>
            <div className="rounded-xl bg-surface-2 px-3 py-2">
              <dt className="text-muted">Por cada dólar</dt>
              <dd className="num font-semibold">{q.rateText} MXN</dd>
            </div>
          </dl>
          {q.cost ? (
            <p className="mt-2 text-[12.5px] text-muted">
              {q.cost.mxn > 0 ? (
                <>
                  Costo total ≈ <MoneyText amountMinor={q.cost.mxn} currency="MXN" className="font-semibold text-danger" /> (
                  <span className="num font-semibold text-danger">{q.cost.pct}</span>) entre comisión y tipo de cambio.
                </>
              ) : (
                <span className="text-success">Llega igual o más que con el tipo de cambio de referencia.</span>
              )}
            </p>
          ) : null}
          {q.stale ? <p className="mt-2 text-[12.5px] font-semibold text-warning">Tiene más de 24 horas: vuelve a cotizar antes de enviar.</p> : null}
        </div>
      </div>

      {mode === null && accounts.length ? (
        <Button type="button" size="sm" variant="secondary" className="ml-[56px] mt-3" onClick={() => setMode("enviado")}>Ya lo envié</Button>
      ) : null}

      {mode === "enviado" ? (
        <form action={action} className="mt-3 flex flex-col gap-3 rounded-xl border border-line p-4" noValidate>
          {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
          <input type="hidden" name="provider" value={q.provider} />
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Pagaste (USD)" htmlFor={`${p}pay`} error={state.fields?.pay}>
              <Input id={`${p}pay`} name="pay" inputMode="decimal" defaultValue={toDecimalString(q.payMinor, "USD")} autoComplete="off" />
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
          <p className="text-xs text-muted">Se registra como gasto en “Envíos a familia”.</p>
          <div className="flex gap-2">
            <SubmitButton size="sm" pendingLabel="Guardando…">Registrar gasto</SubmitButton>
            <Button type="button" size="sm" variant="ghost" onClick={() => setMode(null)}>Cancelar</Button>
          </div>
        </form>
      ) : null}

      {mode === "eliminar" ? (
        <form action={deleteQuoteAction} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={q.id} />
          <p className="min-w-0 flex-1 text-ink">¿Eliminar esta cotización?</p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setMode(null)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
