"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Scale, Trash2 } from "lucide-react";
import { deleteMovementAction } from "@/lib/actions/finance";
import { categoryLabel } from "@/lib/finance/categories";
import { formatShort } from "@/lib/dates";
import { MoneyText } from "@/components/ui/money";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import type { CurrencyCode } from "@/lib/money";

type MovementLike = {
  id: string;
  kind: "ingreso" | "gasto" | "ajuste";
  amount_minor: number;
  currency: CurrencyCode;
  occurred_on: string;
  category: string;
  description: string | null;
  account_id: string;
  planned_item_id: string | null;
};

export function MovementList({
  movements,
  accounts,
  groupByDay = false,
  today,
}: {
  movements: MovementLike[];
  accounts: { id: string; name: string }[];
  groupByDay?: boolean;
  today: string;
}) {
  const names = new Map(accounts.map((a) => [a.id, a.name]));
  if (!groupByDay) {
    return (
      <ul className="divide-y divide-line">
        {movements.map((m) => (
          <Row key={m.id} m={m} account={names.get(m.account_id)} showDate future={m.occurred_on > today} />
        ))}
      </ul>
    );
  }
  const days = new Map<string, MovementLike[]>();
  for (const m of movements) days.set(m.occurred_on, [...(days.get(m.occurred_on) ?? []), m]);
  return (
    <div className="flex flex-col gap-5">
      {[...days.entries()].map(([day, list]) => (
        <section key={day} aria-label={day}>
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted">{formatShort(day)}</h3>
          <ul className="divide-y divide-line">
            {list.map((m) => (
              <Row key={m.id} m={m} account={names.get(m.account_id)} future={m.occurred_on > today} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Row({ m, account, showDate, future }: { m: MovementLike; account?: string; showDate?: boolean; future?: boolean }) {
  const [confirm, setConfirm] = useState(false);
  const Icon = m.kind === "ingreso" ? ArrowDownLeft : m.kind === "gasto" ? ArrowUpRight : Scale;
  const title = m.description || categoryLabel(m.category);
  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={
              "grid h-9 w-9 shrink-0 place-items-center rounded-xl " +
              (m.kind === "ingreso" ? "bg-lime-soft text-graphite" : "bg-surface-2 text-ink-2")
            }
            aria-hidden
          >
            <Icon size={17} />
          </span>
          <div className="min-w-0">
            <p className="flex min-w-0 items-center gap-2 font-medium">
              <span className="truncate">{title}</span>
              {future ? (
                <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted">Programado</span>
              ) : null}
            </p>
            <p className="truncate text-[13px] text-muted">
              {showDate ? `${formatShort(m.occurred_on)} · ` : ""}
              {m.description ? `${categoryLabel(m.category)} · ` : ""}
              {account ?? "Cuenta archivada"}
              {m.planned_item_id ? " · programado" : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <MoneyText
            amountMinor={m.amount_minor}
            currency={m.currency}
            className={"font-semibold " + (future ? "text-muted" : m.amount_minor > 0 ? "text-accent-ink" : "text-ink")}
          />
          <button
            type="button"
            onClick={() => setConfirm(true)}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger"
            aria-label={`Eliminar movimiento ${title}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      {confirm ? (
        <form action={deleteMovementAction} className="mt-2 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={m.id} />
          <p className="min-w-0 flex-1 text-ink">
            ¿Eliminar este movimiento? El saldo de la cuenta se recalcula.
            {m.planned_item_id && m.kind === "gasto" ? " Si tenías dinero apartado para este pago, vuelve a quedar apartado." : ""}
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setConfirm(false)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
