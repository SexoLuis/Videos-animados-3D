"use client";

import { useActionState, useState } from "react";
import { Trash2 } from "lucide-react";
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
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <span className="truncate">{q.provider}</span>
            {q.best ? <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[11px] font-semibold text-graphite">Llega más</span> : null}
            {q.live ? <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-ink-2">En vivo · API de Wise</span> : null}
            {q.stale ? <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning">Vieja: vuelve a cotizar</span> : null}
          </p>
          <p className="text-[13px] text-muted">
            Pagas <MoneyText amountMinor={q.payMinor} currency="USD" className="font-medium text-ink-2" />
            {q.feeMinor !== null ? <> (comisión <MoneyText amountMinor={q.feeMinor} currency="USD" />)</> : null} · 1 USD → {q.rateText} MXN
          </p>
          <p className="text-[12px] text-muted">{q.live ? "Consultada" : "Copiada por ti"} {q.when}{q.note ? ` · ${q.note}` : ""}</p>
        </div>
        <div className="flex items-start gap-1">
          <p className="text-right">
            <span className="block text-[11px] text-muted">Recibe</span>
            <MoneyText amountMinor={q.receiveMinor} currency="MXN" className="font-semibold" />
          </p>
          {!q.live ? (
            <button type="button" onClick={() => setMode("eliminar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger" aria-label={`Eliminar cotización de ${q.provider}`}>
              <Trash2 size={16} />
            </button>
          ) : null}
        </div>
      </div>
      {q.cost ? (
        <p className="mt-1.5 text-[13px] text-muted">
          {q.cost.mxn > 0 ? (
            <>
              Te cuesta ≈ <MoneyText amountMinor={q.cost.mxn} currency="MXN" className="font-semibold text-ink" /> (
              <MoneyText amountMinor={q.cost.usd} currency="USD" />, {q.cost.pct}) entre comisión y tipo de cambio.
            </>
          ) : (
            <>Llega igual o más que con el tipo de cambio de referencia.</>
          )}
        </p>
      ) : null}

      {mode === null && accounts.length ? (
        <Button type="button" size="sm" variant="secondary" className="mt-3" onClick={() => setMode("enviado")}>Ya lo envié</Button>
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
