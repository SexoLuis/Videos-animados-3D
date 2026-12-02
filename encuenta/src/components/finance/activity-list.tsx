import { History } from "lucide-react";
import type { ActivityLogRow } from "@/lib/database.types";
import { MoneyText } from "@/components/ui/money";
import { isCurrencyCode } from "@/lib/money";
import { categoryLabel } from "@/lib/finance/categories";

const ACTION_LABEL = { crear: "Agregaste", actualizar: "Actualizaste", eliminar: "Eliminaste" } as const;

function describe(it: ActivityLogRow): { text: string; amount: number | null } {
  const s = (it.summary ?? {}) as Record<string, unknown>;
  const name = typeof s.name === "string" ? s.name : "registro";
  const amount = typeof s.amount_minor === "number" ? s.amount_minor : typeof s.balance_minor === "number" ? s.balance_minor : null;

  switch (it.entity) {
    case "movimiento": {
      const kind = s.kind;
      const label = kind === "ajuste" ? "Ajustaste el saldo" : kind === "ingreso" ? "Registraste un ingreso" : "Registraste un gasto";
      if (it.action === "eliminar") return { text: `Eliminaste el movimiento “${categoryLabel(name)}”`, amount };
      return { text: kind === "ajuste" ? label : `${label}: ${categoryLabel(name)}`, amount };
    }
    case "obligacion":
    case "ingreso_esperado": {
      const what = it.entity === "obligacion" ? "el pago" : "el ingreso";
      if (it.action === "actualizar" && typeof s.paused === "boolean")
        return { text: `${s.paused ? "Pausaste" : "Reanudaste"} ${what} “${name}”`, amount: null };
      return { text: `${ACTION_LABEL[it.action]} ${what} “${name}”`, amount };
    }
    case "reserva": {
      const status = s.status;
      if (status === "pagada") return { text: `Se usó lo apartado para “${name}”`, amount };
      if (status === "liberada") return { text: `Liberaste lo apartado para “${name}”`, amount: null };
      return { text: `Apartaste dinero para “${name}”`, amount };
    }
    case "deuda":
      if (it.action === "actualizar") return { text: `Actualizaste la deuda “${name}”`, amount: null };
      return { text: `${ACTION_LABEL[it.action]} la deuda “${name}”`, amount: it.action === "crear" ? amount : null };
    case "meta":
      return { text: `${ACTION_LABEL[it.action]} la meta “${name}”`, amount: it.action === "eliminar" ? null : amount };
    case "aporte":
      if (it.action === "eliminar") return { text: `Se quitó un movimiento de la meta “${name}”`, amount: null };
      return amount !== null && amount < 0
        ? { text: `Sacaste dinero de la meta “${name}”`, amount: -amount }
        : { text: `Apartaste para la meta “${name}”`, amount };
    default: {
      if (s.archived) return { text: `Archivaste la cuenta “${name}”`, amount: null };
      if (it.action === "actualizar" && typeof s.previous_balance_minor === "number")
        return { text: `Cambiaste el saldo inicial de “${name}”`, amount };
      return { text: `${ACTION_LABEL[it.action]} la cuenta “${name}”`, amount };
    }
  }
}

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
        const currency = isCurrencyCode(s.currency) ? s.currency : null;
        const { text, amount } = describe(it);
        return (
          <li key={it.id} className="flex gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-ink" />
            <div className="min-w-0 text-sm">
              <p className="text-ink">
                {text}
                {currency && amount !== null ? (
                  <>
                    {" · "}
                    <MoneyText amountMinor={amount} currency={currency} className="font-semibold" />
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
