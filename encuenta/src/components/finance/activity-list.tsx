import { History } from "lucide-react";
import type { ActivityLogRow } from "@/lib/database.types";
import { MoneyText } from "@/components/ui/money";
import { isCurrencyCode } from "@/lib/money";

const ACTION_LABEL = { crear: "Agregaste", actualizar: "Actualizaste", eliminar: "Eliminaste" } as const;

export function ActivityList({ items, timezone }: { items: ActivityLogRow[]; timezone: string }) {
  if (!items.length) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted">
        <History size={16} /> Todavía no hay actividad.
      </p>
    );
  }
  const fmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: timezone });
  return (
    <ol className="space-y-3.5">
      {items.map((it) => {
        const s = (it.summary ?? {}) as Record<string, unknown>;
        const name = typeof s.name === "string" ? s.name : "registro";
        const currency = isCurrencyCode(s.currency) ? s.currency : null;
        const balance = typeof s.balance_minor === "number" ? s.balance_minor : null;
        let text = `${ACTION_LABEL[it.action]} la cuenta “${name}”`;
        if (s.archived) text = `Archivaste la cuenta “${name}”`;
        const balanceChanged = it.action === "actualizar" && typeof s.previous_balance_minor === "number";
        return (
          <li key={it.id} className="flex gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-ink" />
            <div className="min-w-0 text-sm">
              <p className="text-ink">
                {balanceChanged ? `Ajustaste el saldo de “${name}”` : text}
                {currency && balance !== null && !s.archived ? (
                  <>
                    {" · "}
                    <MoneyText amountMinor={balance} currency={currency} className="font-semibold" />
                  </>
                ) : null}
              </p>
              <p className="text-xs text-muted">{fmt.format(new Date(it.created_at))}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
