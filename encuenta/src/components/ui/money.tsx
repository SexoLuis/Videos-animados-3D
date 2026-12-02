import { formatMoney, money } from "@/lib/money";
import type { CurrencyCode } from "@/lib/money";
import { cx } from "./cx";

/** Muestra dinero con la moneda separada visualmente del número. */
export function MoneyText({
  amountMinor,
  currency,
  className,
  codeClassName,
}: {
  amountMinor: number;
  currency: CurrencyCode;
  className?: string;
  codeClassName?: string;
}) {
  const text = formatMoney(money(amountMinor, currency), { showCode: false });
  return (
    <span className={cx("num whitespace-nowrap", className)}>
      {text}
      <span className={cx("ml-1 text-[0.55em] font-semibold tracking-[0.04em] opacity-70", codeClassName)}>{currency}</span>
    </span>
  );
}
