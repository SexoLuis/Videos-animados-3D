import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DemoNote, TopBar } from '../../components/ui';
import type { Role } from '../../services/types';
import { errorMessage, service } from '../../state/service';
import { useSession } from '../../state/session';

export function SignIn() {
  const [params] = useSearchParams();
  const role: Role = params.get('role') === 'driver' ? 'driver' : 'rider';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useSession();
  const nav = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    try {
      const u = service.createUser({ name, email, role });
      signIn(u.id);
      nav(role === 'rider' ? '/rider' : u.driver ? '/driver' : '/driver/onboarding', { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="screen">
      <TopBar back="/" title={role === 'rider' ? 'Rider sign in' : 'Driver sign in'} />
      <form className="content stack" onSubmit={submit} noValidate>
        <h2 className="h2">{role === 'rider' ? 'Ride fair. Pay less.' : 'Keep your full fare.'}</h2>
        <label className="field">
          <span>Full name</span>
          <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Johnson" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.com" />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <DemoNote>
          Demo sign-in: no password, no verification. Your info stays in this browser only. Real accounts arrive with the backend (Stage 3).
        </DemoNote>
        <div className="spacer" />
        <button className="btn btn-primary btn-lg" type="submit">Continue</button>
      </form>
    </div>
  );
}
