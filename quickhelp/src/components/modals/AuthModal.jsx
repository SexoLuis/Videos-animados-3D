import { useState } from 'react'
import { AlertCircle, MailCheck } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Field, inputCls } from '../ui/Field'
import { signIn, signUp } from '../../services/api'
import { isBackendConfigured } from '../../lib/supabase'
import { useApp } from '../../context/AppContext'

export default function AuthModal({ mode: initial = 'signin', reason, onClose }) {
  const { notify } = useApp()
  const [mode, setMode] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sentTo, setSentTo] = useState('') // email waiting for confirmation
  const isUp = mode === 'signup'

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setError('')
    if (!isBackendConfigured) return setError('Accounts aren’t connected in this preview.')
    setBusy(true)
    try {
      if (isUp) {
        const res = await signUp(data)
        if (res.needsConfirmation) return setSentTo(data.email)
        onClose()
        notify('Welcome to QuickHelp!', 'Your account is ready.')
      } else {
        await signIn(data)
        onClose()
        notify('Welcome back!')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (sentTo) {
    return (
      <Modal open onClose={onClose} title="Check your email">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime">
            <MailCheck className="h-8 w-8" />
          </span>
          <p className="mt-5 text-navy/75">
            We sent a confirmation link to <strong className="text-navy">{sentTo}</strong>. Open it to activate your account, then come back and sign in.
          </p>
          <Button variant="navy" className="mt-6 w-full" onClick={() => { setSentTo(''); setMode('signin') }}>
            Go to sign in
          </Button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal open onClose={onClose} title={isUp ? 'Join QuickHelp' : 'Sign in'}>
      <p className="-mt-3 mb-6 text-sm text-navy/60">
        {reason ?? (isUp ? 'Create a free account to post, request items and connect with neighbors.' : 'Good to see you again.')}
      </p>
      <form onSubmit={submit} className="space-y-4" noValidate={false}>
        {isUp && (
          <Field label="Full name">
            <input id="auth-name" name="name" required maxLength={80} autoComplete="name" className={inputCls} placeholder="Alex Johnson" />
          </Field>
        )}
        <Field label="Email">
          <input id="auth-email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@example.com" />
        </Field>
        <Field label="Password" hint={isUp ? 'At least 8 characters.' : undefined}>
          <input
            id="auth-password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={isUp ? 'new-password' : 'current-password'}
            className={inputCls}
            placeholder={isUp ? 'Create a password' : 'Your password'}
          />
        </Field>
        {isUp && (
          <Field label="City" hint="We use it to show what’s near you.">
            <input id="auth-city" name="city" required maxLength={80} autoComplete="address-level2" className={inputCls} placeholder="Richmond, VA" />
          </Field>
        )}
        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </p>
        )}
        <Button type="submit" variant="navy" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Please wait…' : isUp ? 'Create account' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-navy/60">
        {isUp ? 'Already have an account?' : 'New to QuickHelp?'}{' '}
        <button
          onClick={() => { setMode(isUp ? 'signin' : 'signup'); setError('') }}
          className="font-semibold text-navy underline decoration-lime decoration-2 underline-offset-4"
        >
          {isUp ? 'Sign in' : 'Get started'}
        </button>
      </p>
    </Modal>
  )
}
