"use client";

import { useState } from "react";
import { Pause, Pencil, Play, Trash2 } from "lucide-react";
import { deletePlannedItemAction, togglePlannedItemAction } from "@/lib/actions/finance";
import type { PlannedItem } from "@/lib/finance/occurrences";
import { frequencyLabel } from "@/lib/finance/schedule";
import { categoryLabel } from "@/lib/finance/categories";
import { formatShort } from "@/lib/dates";
import { MoneyText } from "@/components/ui/money";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { PlannedItemForm } from "./planned-item-form";
import type { AccountOption } from "./types";
import type { CurrencyCode } from "@/lib/money";

export function PlannedItemList({
  items,
  nextDates,
  accounts,
  primary,
  today,
}: {
  items: PlannedItem[];
  nextDates: Record<string, string | null>;
  accounts: AccountOption[];
  primary: CurrencyCode;
  today: string;
}) {
  return (
    <ul className="divide-y divide-line">
      {items.map((it) => (
        <Row key={it.id} item={it} next={nextDates[it.id] ?? null} accounts={accounts} primary={primary} today={today} />
      ))}
    </ul>
  );
}

function Row({
  item,
  next,
  accounts,
  primary,
  today,
}: {
  item: PlannedItem;
  next: string | null;
  accounts: AccountOption[];
  primary: CurrencyCode;
  today: string;
}) {
  const [mode, setMode] = useState<null | "editar" | "eliminar">(null);
  const pago = item.direction === "pago";
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <span className="truncate">{item.name}</span>
            {!item.isActive ? <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted">En pausa</span> : null}
            {pago && item.priority === "alta" ? <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning">Prioridad alta</span> : null}
          </p>
          <p className="text-[13px] text-muted">
            {frequencyLabel(item.frequency)} · {categoryLabel(item.category)}
            {pago && !item.isEssential ? " · flexible" : ""}
          </p>
          <p className="text-[13px] text-muted">
            {item.isActive ? (next ? <>Próxima: <span className="first-letter:uppercase">{formatShort(next)}</span></> : "Ya no tiene fechas próximas") : "No aparece en el calendario mientras está en pausa"}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <MoneyText amountMinor={item.amountMinor} currency={item.currency} className="font-semibold" />
          <div className="flex">
            <button type="button" onClick={() => setMode(mode === "editar" ? null : "editar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink" aria-label={`Editar ${item.name}`} aria-expanded={mode === "editar"}>
              <Pencil size={16} />
            </button>
            <form action={togglePlannedItemAction}>
              <input type="hidden" name="id" value={item.id} />
              <input type="hidden" name="active" value={String(!item.isActive)} />
              <button type="submit" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink" aria-label={item.isActive ? `Pausar ${item.name}` : `Reanudar ${item.name}`}>
                {item.isActive ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </form>
            <button type="button" onClick={() => setMode("eliminar")} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-danger" aria-label={`Eliminar ${item.name}`}>
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
      {mode === "editar" ? (
        <div className="mt-3 rounded-xl border border-line p-4">
          <PlannedItemForm direction={item.direction} accounts={accounts} primary={primary} today={today} item={item} onDone={() => setMode(null)} />
        </div>
      ) : null}
      {mode === "eliminar" ? (
        <form action={deletePlannedItemAction} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={item.id} />
          <p className="min-w-0 flex-1 text-ink">
            ¿Eliminar “{item.name}”? Lo apartado se libera. Los pagos que ya registraste se quedan en tus movimientos.
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setMode(null)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Eliminando…">Eliminar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
