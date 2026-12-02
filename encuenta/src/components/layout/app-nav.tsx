"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Ellipsis, LogOut, X } from "lucide-react";
import { NAV_ITEMS, MOBILE_PRIMARY } from "./nav-items";
import { Logo } from "@/components/brand/logo";
import { cx } from "@/components/ui/cx";
import { t } from "@/i18n";

function shortLabel(label: string) {
  const s = label.replace(/^Mis /, "");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function Sidebar({ signOut }: { signOut: () => Promise<void> }) {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
      <Link href="/inicio" className="mb-8 px-2" aria-label="EnCuenta, ir a Inicio">
        <Logo size={30} />
      </Link>
      <nav aria-label="Secciones" className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cx(
                "group flex h-10 items-center gap-3 rounded-xl px-3 text-[14.5px] font-medium transition-colors",
                active ? "bg-nav-active text-white" : "text-ink-2 hover:bg-surface-2",
              )}
            >
              <Icon size={18} strokeWidth={1.9} className={active ? "text-lime" : "text-muted group-hover:text-ink"} />
              {label}
            </Link>
          );
        })}
      </nav>
      <form action={signOut} className="pt-4">
        <button
          type="submit"
          className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[14.5px] font-medium text-muted hover:bg-surface-2 hover:text-ink"
        >
          <LogOut size={18} strokeWidth={1.9} />
          {t.nav.salir}
        </button>
      </form>
    </aside>
  );
}

export function MobileNav({ signOut }: { signOut: () => Promise<void> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const primary = MOBILE_PRIMARY.map((h) => NAV_ITEMS.find((i) => i.href === h)!);
  const secondary = NAV_ITEMS.filter((i) => !MOBILE_PRIMARY.includes(i.href));
  const moreActive = secondary.some((i) => isActive(pathname, i.href));

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/92 backdrop-blur-xl lg:hidden"
        style={{ paddingLeft: "env(safe-area-inset-left, 0px)", paddingRight: "env(safe-area-inset-right, 0px)" }}
      >
        <ul className="mx-auto grid h-16 max-w-lg grid-cols-5 items-stretch">
          {primary.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            const isPlan = href === "/planificar";
            return (
              <li key={href} className="flex">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className="flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium"
                >
                  {isPlan ? (
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-on-accent shadow-card">
                      <Icon size={20} strokeWidth={2.1} />
                    </span>
                  ) : (
                    <Icon size={21} strokeWidth={active ? 2.2 : 1.8} className={active ? "text-ink" : "text-muted"} />
                  )}
                  <span className={cx(isPlan && "sr-only", active ? "text-ink" : "text-muted")}>
                    {shortLabel(label)}
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="flex">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mas-menu"
              className="flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium"
            >
              <Ellipsis size={21} className={moreActive ? "text-ink" : "text-muted"} />
              <span className={moreActive ? "text-ink" : "text-muted"}>{t.nav.mas}</span>
            </button>
          </li>
        </ul>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Más secciones" id="mas-menu">
          <button aria-label="Cerrar" className="absolute inset-0 bg-graphite/50 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <div className="rise pb-safe absolute inset-x-0 bottom-0 rounded-t-[1.75rem] bg-surface px-4 pt-3 shadow-card">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="font-display text-base font-bold">Todas las secciones</p>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-surface-2" aria-label="Cerrar menú">
                <X size={18} />
              </button>
            </div>
            <ul className="grid grid-cols-3 gap-2 pb-3">
              {secondary.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className="flex h-24 flex-col items-center justify-center gap-2 rounded-2xl bg-surface-2 px-2 text-center text-[13px] font-medium text-ink aria-[current=page]:ring-2 aria-[current=page]:ring-accent"
                  >
                    <Icon size={22} strokeWidth={1.8} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <form action={signOut} className="border-t border-line py-2">
              <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 text-sm font-medium text-muted">
                <LogOut size={17} /> {t.nav.salir}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
