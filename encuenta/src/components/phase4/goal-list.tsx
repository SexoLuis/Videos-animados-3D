"use client";

import { useActionState, useState } from "react";
import { Trash2 } from "lucide-react";
import { contributeAction, deleteGoalAction } from "@/lib/actions/phase4";
import type { FormState } from "@/app/(app)/configuracion/actions";
import type { Goal } from "@/lib/data/finance";
import { formatShort } from "@/lib/dates";
import { MoneyText } from "@/components/ui/money";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Field, FormMessage, Input } from "@/components/ui/field";

export type GoalView = { goal: Goal; accountName: string; monthlyNeededMinor: number | null; monthsLeft: number | null };

export function GoalList({ rows }: { rows: GoalView[] }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => (
        <GoalRow key={r.goal.id} row={r} />
      ))}
    </ul>
  );
}

function GoalRow({ row }: { row: GoalView }) {
  const { goal } = row;
  const [mode, setMode] = useState<null | "aportar" | "retirar" | "eliminar">(null);
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await contributeAction(prev, fd);
    if (r.ok) setMode(null);
    return r;
  }, {});
  const pct = goal.target_minor > 0 ? Math.min(100, Math.round((goal.saved_minor * 100) / goal.target_minor)) : 0;
  const missing = Math.max(0, goal.target_minor - goal.saved_minor);
  const p = `g-${goal.id.slice(0, 8)}-`;

  return (
    <li className="py-4 first:pt-0 last:pb-0" data-testid="goal-row">
      {state.ok && state.message ? <div className="mb-3"><FormMessage tone="success">{state.message}</FormMessage></div> : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <span className="truncate">{goal.name}</span>
            {missing === 0 ? <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[11px] font-semibold text-graphite">¡Lograda!</span> : null}
          </p>
          <p className="text-[13px] text-muted">
            En {row.accountName}
            {goal.target_date ? <> · para el {formatShort(goal.target_date)}</> : null}
          </p>
        </div>
        <div className="flex items-start gap-1">
          <p className="text-right">
            <MoneyText amountMinor={goal.saved_minor} currency={goal.currency} className="font-semibold" />
            <span className="block text-[12px] text-muted">de <MoneyText amountMinor={goal.target_minor} currency={goal.currency} /></span>
          </p>
          <button type="button" onClick={() => setMode("eliminar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger" aria-label={`Eliminar ${goal.name}`}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`Ahorrado ${pct}%`}>
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-[13px] text-muted">
        {pct}%{missing > 0 ? <> · faltan <MoneyText amountMinor={missing} currency={goal.currency} className="font-semibold text-ink" /></> : null}
        {row.monthlyNeededMinor != null && missing > 0 ? (
          <> · aparta <MoneyText amountMinor={row.monthlyNeededMinor} currency={goal.currency} className="font-semibold text-ink" /> al mes para llegar a tiempo</>
        ) : null}
        {row.monthsLeft === 0 && missing > 0 ? " · la fecha ya pasó" : null}
      </p>

      {mode === null ? (
        <div className="mt-3 flex gap-2">
          {missing > 0 ? <Button type="button" size="sm" variant="secondary" onClick={() => setMode("aportar")}>Apartar dinero</Button> : null}
          {goal.saved_minor > 0 ? <Button type="button" size="sm" variant="ghost" onClick={() => setMode("retirar")}>Sacar</Button> : null}
        </div>
      ) : null}

      {mode === "aportar" || mode === "retirar" ? (
        <form action={action} className="mt-3 flex flex-col gap-3 rounded-xl border border-line p-4" noValidate>
          {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
          <input type="hidden" name="goalId" value={goal.id} />
          <input type="hidden" name="mode" value={mode} />
          <Field
            label={mode === "aportar" ? "¿Cuánto apartas?" : "¿Cuánto sacas?"}
            htmlFor={`${p}amount`}
            error={state.fields?.amount}
            hint={mode === "aportar" ? "El dinero se queda en tu cuenta, pero ya no cuenta como libre." : "Vuelve a estar libre en tu cuenta."}
          >
            <Input id={`${p}amount`} name="amount" inputMode="decimal" placeholder="0.00" autoComplete="off" />
          </Field>
          <div className="flex gap-2">
            <SubmitButton size="sm" pendingLabel="Guardando…">{mode === "aportar" ? "Apartar" : "Sacar"}</SubmitButton>
            <Button type="button" size="sm" variant="ghost" onClick={() => setMode(null)}>Cancelar</Button>
          </div>
        </form>
      ) : null}

      {mode === "eliminar" ? (
        <form action={deleteGoalAction} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={goal.id} />
          <p className="min-w-0 flex-1 text-ink">¿Eliminar “{goal.name}”? Lo ahorrado vuelve a estar libre en tu cuenta. No se borra dinero.</p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setMode(null)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
