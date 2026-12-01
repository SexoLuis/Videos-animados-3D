import { useState } from 'react'
import { ImagePlus, Gift, Wrench } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Field, inputCls } from '../ui/Field'
import { FREE_CATEGORIES } from '../../data/freeItems'
import { serviceCategories } from '../../data/services'
import { createFreeItem, createServiceOffer } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function PostModal({ type: initial = 'item', onClose }) {
  const { notify } = useApp()
  const [type, setType] = useState(initial)
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState(false)
  const isItem = type === 'item'

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    await (isItem ? createFreeItem(data) : createServiceOffer(data)) // TODO: backend + photo storage
    setBusy(false)
    onClose()
    notify(isItem ? 'Item draft saved' : 'Service draft saved', 'Publishing opens when accounts go live. Thanks for sharing!')
  }

  return (
    <Modal open onClose={onClose} title={isItem ? 'Post a free item' : 'Offer a service'} size="lg">
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-mist p-1">
        {[
          { id: 'item', label: 'Free item', Icon: Gift },
          { id: 'service', label: 'Service', Icon: Wrench },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setType(id)}
            className={`flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${type === id ? 'bg-white shadow-soft' : 'text-navy/60'}`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      <form key={type} onSubmit={submit} className="space-y-4">
        {isItem && (
          <label className="flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-navy/15 bg-mist/60 text-center transition hover:border-navy/30">
            {preview ? (
              <img src={preview} alt="Selected item" className="h-48 w-full object-cover" />
            ) : (
              <div className="px-6 py-8">
                <ImagePlus className="mx-auto h-8 w-8 text-navy/40" />
                <p className="mt-2 text-sm font-semibold">Add photos</p>
                <p className="text-xs text-navy/50">Clear photos get picked up faster</p>
              </div>
            )}
            <input
              type="file"
              name="photo"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) setPreview(URL.createObjectURL(f))
              }}
            />
          </label>
        )}

        <Field label={isItem ? 'What are you giving away?' : 'What can you help with?'}>
          <input name="title" required className={inputCls} placeholder={isItem ? 'e.g. Gray 3-seat sofa' : 'e.g. IKEA furniture assembly'} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <select name="category" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {(isItem ? FREE_CATEGORIES.filter((c) => c.id !== 'all') : serviceCategories).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label ?? c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Your area">
            <input name="location" required className={inputCls} placeholder="City or ZIP code" />
          </Field>
        </div>

        <Field label="Short description">
          <textarea
            name="description"
            rows={3}
            className={`${inputCls} h-auto py-3`}
            placeholder={isItem ? 'Condition, size, pickup details…' : 'Experience, availability, tools you bring…'}
          />
        </Field>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="navy" disabled={busy}>
            {busy ? 'Saving…' : isItem ? 'Post item' : 'Publish service'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
