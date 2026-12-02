import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";

export function PageHeader({ title, subtitle, action }: { title: ReactNode; subtitle?: ReactNode; action?: ReactNode }) {
  return (
    <header className="mb-6 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <LogoMark size={28} className="mb-4 lg:hidden" />
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[30px]">{title}</h1>
        {subtitle ? <p className="mt-1 text-[15px] text-muted">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
