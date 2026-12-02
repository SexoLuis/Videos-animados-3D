import { STATE_LABEL, type OccurrenceState } from "@/lib/finance/occurrences";
import { cx } from "@/components/ui/cx";

const STYLE: Record<OccurrenceState, string> = {
  pagado: "bg-lime-soft text-graphite",
  recibido: "bg-lime-soft text-graphite",
  apartado: "bg-lime-soft text-graphite",
  omitido: "bg-surface-2 text-muted",
  parcial: "bg-warning-bg text-warning",
  pendiente: "bg-surface-2 text-ink-2",
  esperado: "bg-surface-2 text-ink-2",
  vencido: "bg-danger-bg text-danger",
  atrasado: "bg-warning-bg text-warning",
};

export function StateChip({ state }: { state: OccurrenceState }) {
  return (
    <span className={cx("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold", STYLE[state])}>
      {STATE_LABEL[state]}
    </span>
  );
}
