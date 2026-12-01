export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-navy/50">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'h-12 w-full rounded-xl border border-navy/12 bg-white px-4 text-[15px] text-navy placeholder:text-navy/40 outline-none transition focus:border-navy/40 focus:ring-4 focus:ring-lime/40'
