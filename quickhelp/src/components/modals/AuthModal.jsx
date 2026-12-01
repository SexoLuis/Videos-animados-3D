import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Field, inputCls } from '../ui/Field'
import { signIn, signUp } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function AuthModal({ mode: initial = 'signin', onClose }) {
  const { notify } = useApp()
  const [mode, setMode] = useState(initial)
  const [busy, setBusy] = useState(false)
  const isUp = mode === 'signup'

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    await (isUp ? signUp(data) : signIn(data)) // TODO: real auth provider
    setBusy(false)
    onClose()
    notify(isUp ? 'You’re on the list!' : 'Welcome back!', 'Accounts open soon — we’ll email you when QuickHelp launches in your area.')
  }

  return (
    <Modal open onClose={onClose} title={isUp ? 'Join QuickHelp' : 'Sign in'}>
      <p className="-mt-3 mb-6 text-sm text-navy/60">
        {isUp ? 'Create a free account to post, request items and connect with neighbors.' : 'Good to see you again.'}
      </p>
      <form onSubmit={submit} className="space-y-4">
        {isUp && (
          <Field label="Full name">
            <input name="name" required autoComplete="name" className={inputCls} placeholder="Alex Johnson" />
          </Field>
        )}
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <input name="password" type="password" required minLength={8} autoComplete={isUp ? 'new-password' : 'current-password'} className={inputCls} placeholder="At least 8 characters" />
        </Field>
        {isUp && (
          <Field label="ZIP code" hint="We use it to show what’s near you.">
            <input name="zip" inputMode="numeric" pattern="[0-9]{5}" required className={inputCls} placeholder="23220" />
          </Field>
        )}
        <Button type="submit" variant="navy" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Please wait…' : isUp ? 'Create account' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-navy/60">
        {isUp ? 'Already have an account?' : 'New to QuickHelp?'}{' '}
        <button onClick={() => setMode(isUp ? 'signin' : 'signup')} className="font-semibold text-navy underline decoration-lime decoration-2 underline-offset-4">
          {isUp ? 'Sign in' : 'Get started'}
        </button>
      </p>
    </Modal>
  )
}
