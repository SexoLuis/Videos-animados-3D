import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ toast, onClose }) {
  if (!toast) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex justify-center px-4" role="status" aria-live="polite">
      <div className="pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl bg-navy px-4 py-3 text-sm text-white shadow-lift">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
        <div>
          <p className="font-semibold">{toast.title}</p>
          {toast.message && <p className="mt-0.5 text-white/70">{toast.message}</p>}
        </div>
        <button onClick={onClose} className="-m-1 ml-2 rounded-full p-1 text-white/60 hover:text-white" aria-label="Dismiss">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
