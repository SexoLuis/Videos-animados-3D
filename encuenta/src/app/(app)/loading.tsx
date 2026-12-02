export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Cargando" className="space-y-5">
      <div className="h-9 w-48 animate-pulse rounded-xl bg-surface-2" />
      <div className="h-56 animate-pulse rounded-[1.75rem] bg-surface-2" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-surface-2" />
        <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-surface-2" />
      </div>
    </div>
  );
}
