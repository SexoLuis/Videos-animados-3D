import Link from "next/link";
import { Check } from "lucide-react";
import { PageHeader } from "./page-header";
import { Card, PhaseBadge } from "@/components/ui/card";

/** Sección planificada para una fase posterior. Describe lo que hará, sin datos ficticios. */
export function ComingSoon({ title, subtitle, phase, features }: { title: string; subtitle: string; phase: number; features: string[] }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <PhaseBadge phase={phase} />
          <p className="text-sm text-muted">Esta sección se construye en la Fase {phase}.</p>
        </div>
        <ul className="space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[15px] text-ink-2">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime-soft text-graphite">
                <Check size={13} strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>
        <Link href="/inicio" className="mt-6 inline-block text-sm font-semibold text-accent-ink hover:underline">
          Volver a Inicio
        </Link>
      </Card>
    </>
  );
}
