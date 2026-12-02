import {
  ArrowLeftRight,
  BarChart3,
  CalendarDays,
  CreditCard,
  House,
  ListChecks,
  PiggyBank,
  Receipt,
  Settings,
  SlidersHorizontal,
  Split,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { t } from "@/i18n";

export type NavItem = { href: string; label: string; icon: LucideIcon; phase: number };

export const NAV_ITEMS: NavItem[] = [
  { href: "/inicio", label: t.nav.inicio, icon: House, phase: 1 },
  { href: "/movimientos", label: t.nav.movimientos, icon: Receipt, phase: 2 },
  { href: "/ingresos", label: t.nav.ingresos, icon: Wallet, phase: 2 },
  { href: "/obligaciones", label: t.nav.obligaciones, icon: ListChecks, phase: 2 },
  { href: "/planificar", label: t.nav.planificar, icon: Split, phase: 3 },
  { href: "/deudas", label: t.nav.deudas, icon: CreditCard, phase: 4 },
  { href: "/ahorros", label: t.nav.ahorros, icon: PiggyBank, phase: 4 },
  { href: "/reportes", label: t.nav.reportes, icon: BarChart3, phase: 4 },
  { href: "/transferencias", label: t.nav.transferencias, icon: ArrowLeftRight, phase: 5 },
  { href: "/calendario", label: t.nav.calendario, icon: CalendarDays, phase: 2 },
  { href: "/simulador", label: t.nav.simulador, icon: SlidersHorizontal, phase: 3 },
  { href: "/configuracion", label: t.nav.configuracion, icon: Settings, phase: 1 },
];

/** Accesos de la barra inferior en móvil. El resto vive en "Más". */
export const MOBILE_PRIMARY = ["/inicio", "/movimientos", "/planificar", "/obligaciones"];
