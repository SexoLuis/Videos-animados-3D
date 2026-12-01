import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DemoNote, TopBar } from '../../components/ui';
import type { Role } from '../../services/types';
import { service, useAction } from '../../state/service';

export function SignIn() {
  const [params] = useSearchParams();
  const role: Role = params.get('role') === 'driver' ? 'driver' : 'rider';
  const demo = service.mode === 'demo';
  const [mode, setMode] = useState<'signup' | 'signin'>(params.get('mode') === 'signin' ? 'signin' : 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checkEmail, setCheckEmail] = useState(false);
  const { busy, error, run } = useAction();
  const nav = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      if (mode === 'signup') {
        const res = await service.signUp({ name, email, password, role });
        if (res.needsEmailConfirmation) {
          setCheckEmail(true);
          return;
        }
      } else {
        await service.signIn({ email, password });
      }
      const u = service.currentUser();
      nav(u?.role === 'driver' ? (u.driver ? '/driver' : '/driver/onboarding') : '/rider', { replace: true });
    });
  }

  if (checkEmail) {
    return (
      <div className="screen">
        <TopBar back="/" title="Check your email" />
        <div className="content stack">
          <h2 className="h2">Confirm your email</h2>
          <p className="muted">We sent a confirmation link to <strong>{email}</strong>. Open it on this device, then sign in.</p>
          <button className="btn btn-primary btn-lg" onClick={() => { setCheckEmail(false); setMode('signin'); }}>I confirmed — sign in</button>
        </div>
      </div>
    );
  }

  const title = role === 'rider' ? 'Rider' : 'Driver';
  return (
    <div className="screen">
      <TopBar back="/" title={`${title} ${mode === 'signup' ? 'sign up' : 'sign in'}`} />
      <form className="content stack" onSubmit={submit} noValidate>
        <h2 className="h2">{role === 'rider' ? 'Ride fair. Pay less.' : 'Keep your full fare.'}</h2>
        {!demo && (
          <div className="segmented" role="tablist">
            <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>Create account</button>
            <button type="button" role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'on' : ''} onClick={() => setMode('signin')}>Sign in</button>
          </div>
        )}
        {mode === 'signup' && (
          <label className="field">
            <span>Full name</span>
            <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Johnson" />
          </label>
        )}
        <label className="field">
          <span>Email</span>
          <input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.com" />
        </label>
        {!demo && (
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'signup' ? 'At least 8 characters' : ''}
            />
          </label>
        )}
        {error && <p className="error" role="alert">{error}</p>}
        {demo ? (
          <DemoNote>Demo sign-in: no password, no verification. Your info stays in this browser only.</DemoNote>
        ) : (
          mode === 'signup' && <p className="fine-print">One account = one role. Use a different email to be both rider and driver.</p>
        )}
        <div className="spacer" />
        <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>
          {busy ? 'Please wait…' : mode === 'signup' ? 'Continue' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
