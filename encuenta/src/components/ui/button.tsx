import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "./cx";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background,color,transform] active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none select-none";
const sizes = { md: "h-11 px-5 text-[15px]", sm: "h-9 px-4 text-sm", lg: "h-12 px-6 text-base" };
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-95",
  secondary: "bg-surface-2 text-ink hover:bg-line",
  ghost: "text-ink-2 hover:bg-surface-2",
  danger: "bg-danger-bg text-danger hover:brightness-95",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra?: string) {
  return cx(base, sizes[size], variants[variant], extra);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
