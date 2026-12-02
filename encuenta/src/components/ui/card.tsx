import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

export function Card({ className, ...props }: ComponentProps<"section">) {
  return <section className={cx("rounded-[var(--radius-card)] bg-surface p-5 shadow-card", className)} {...props} />;
}

export function CardHeader({ title, action, eyebrow }: { title: ReactNode; action?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? <p className="mb-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted">{eyebrow}</p> : null}
        <h2 className="font-display text-[17px] font-bold tracking-[-0.01em] text-ink">{title}</h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

export function PhaseBadge({ phase }: { phase: number }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
      Fase {phase}
    </span>
  );
}
