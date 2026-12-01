import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../../components/Logo';
import { Avatar } from '../../components/ui';
import { initials } from '../../lib/format';
import { useDb } from '../../state/service';
import { useSession } from '../../state/session';

export function Welcome() {
  const db = useDb();
  const { signIn } = useSession();
  const nav = useNavigate();

  return (
    <div className="welcome">
      <div className="welcome-top">
        <Logo size={40} light />
        <h1 className="welcome-title">Fair rides.<br /><span className="accent">Fair play.</span></h1>
        <p className="welcome-sub">A better ride for everyone. Drivers keep their full fare and 100% of tips. FAREPLAY charges a flat $1 per ride.</p>
      </div>
      <div className="welcome-actions">
        <Link to="/signin?role=rider" className="btn btn-primary btn-lg">Get a ride</Link>
        <Link to="/signin?role=driver" className="btn btn-ghost-light btn-lg">Drive with FAREPLAY</Link>

        {db.users.length > 0 && (
          <div className="welcome-accounts">
            <p className="eyebrow light">Continue as (demo accounts on this device)</p>
            {db.users.map((u) => (
              <button
                key={u.id}
                className="account-chip"
                onClick={() => {
                  signIn(u.id);
                  nav(u.role === 'rider' ? '/rider' : '/driver');
                }}
              >
                <Avatar text={initials(u.name)} size={34} />
                <span className="grow">
                  <strong>{u.name}</strong>
                  <small>{u.role === 'rider' ? 'Rider' : 'Driver'} · {u.email}</small>
                </span>
              </button>
            ))}
          </div>
        )}
        <p className="fine-print light">
          Early preview. Rides, payments, maps and GPS are simulated. No real trips are dispatched and no cards are charged.
        </p>
      </div>
    </div>
  );
}
