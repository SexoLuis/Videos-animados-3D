import { useState } from 'react'
import { AlertCircle, ImagePlus, Gift, Wrench } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Field, inputCls } from '../ui/Field'
import { FREE_CATEGORIES } from '../../data/freeItems'
import { serviceCategories } from '../../data/services'
import { createFreeItem, createServiceOffer } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function PostModal({ type: initial = 'item', onClose }) {
  const { notify, refreshData, profile } = useApp()
  const [type, setType] = useState(initial)
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isItem = type === 'item'

  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const data = Object.fromEntries(form)
    setError('')
    setBusy(true)
    try {
      if (isItem) await createFreeItem({ ...data, photo: form.get('photo') })
      else await createServiceOffer(data)
      refreshData()
      onClose()
      notify(isItem ? 'Your item is live' : 'Your service is live', 'Neighbors nearby can see it now.')
      document.querySelector(isItem ? '#free-stuff' : '#services')?.scrollIntoView({ behavior: 'smooth' })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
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
            onClick={() => { setType(id); setError('') }}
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
                <p className="mt-2 text-sm font-semibold">Add a photo</p>
                <p className="text-xs text-navy/50">JPG, PNG or WebP, up to 5 MB</p>
              </div>
            )}
            <input
              id="post-photo"
              type="file"
              name="photo"
              accept="image/jpeg,image/png,image/webp,image/heic"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) setPreview(URL.createObjectURL(f))
              }}
            />
          </label>
        )}

        <Field label={isItem ? 'What are you giving away?' : 'What can you help with?'}>
          <input id="post-title" name="title" required minLength={2} maxLength={100} className={inputCls} placeholder={isItem ? 'e.g. Gray 3-seat sofa' : 'e.g. IKEA furniture assembly'} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <select id="post-category" name="category" required className={inputCls} defaultValue="">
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
          <Field label="City">
            <input id="post-city" name="city" required minLength={2} maxLength={80} defaultValue={profile?.city ?? ''} className={inputCls} placeholder="Richmond" />
          </Field>
        </div>

        {isItem && (
          <Field label="Neighborhood (optional)" hint="Never share your exact address publicly.">
            <input id="post-neighborhood" name="neighborhood" maxLength={80} className={inputCls} placeholder="e.g. The Fan" />
          </Field>
        )}

        <Field label="Short description">
          <textarea
            id="post-description"
            name="description"
            rows={3}
            maxLength={1000}
            className={`${inputCls} h-auto py-3`}
            placeholder={isItem ? 'Condition, size, pickup details…' : 'Experience, availability, tools you bring…'}
          />
        </Field>

        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="navy" disabled={busy}>
            {busy ? 'Publishing…' : isItem ? 'Post item' : 'Publish service'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
