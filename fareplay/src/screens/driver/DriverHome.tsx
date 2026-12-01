import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { DemoMap } from '../../components/DemoMap';
import { BottomNav } from '../../components/Nav';
import { DemoBadge, Icon } from '../../components/ui';
import { miles, minutes, money } from '../../lib/format';
import { cents } from '../../lib/pricing';
import { errorMessage, service, useDb } from '../../state/service';
import { useUser } from '../../state/session';

export function DriverHome() {
  useDb();
  const user = useUser();
  const nav = useNavigate();
  const [error, setError] = useState('');

  if (!user.driver) return <Navigate to="/driver/onboarding" replace />;
  const active = service.activeRideForDriver(user.id);
  if (active) return <Navigate to={`/driver/trip/${active.id}`} replace />;

  const online = user.driver.online;
  const requests = online ? service.openRequestsFor(user.id) : [];
  const startOfDay = new Date().setHours(0, 0, 0, 0);
  const today = service.ridesForDriver(user.id).filter((r) => r.status === 'completed' && r.createdAt >= startOfDay);
  const todayEarned = cents(today.reduce((s, r) => s + r.quote.driverFare + r.quote.tip, 0));

  function accept(id: string) {
    try {
      service.acceptRide(id, user.id);
      nav(`/driver/trip/${id}`);
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return (
    <div className="screen map-screen with-nav">
      <DemoMap
        markers={[
          { id: 'me', at: user.driver.location, kind: 'driver' },
          ...requests.map((r) => ({ id: r.id, at: r.pickup, kind: 'pickup' as const })),
        ]}
        fit={[user.driver.location, ...requests.map((r) => r.pickup)]}
        minSpan={2.5}
        visible={requests.length ? 0.26 : 0.45}
      />
      <div className="map-top">
        <div className="earnings-pill">
          <small>Today</small>
          <strong>{money(todayEarned)}</strong>
        </div>
      </div>
      <section className="sheet">
        <div className="sheet-handle" />
        <button
          className={`online-toggle${online ? ' on' : ''}`}
          onClick={() => service.setDriverOnline(user.id, !online)}
          aria-pressed={online}
        >
          <Icon name="power" />
          {online ? 'You’re online — Go offline' : 'Go online'}
        </button>

        {!online && <p className="muted center">Go online to see ride requests near you.</p>}

        {online && requests.length === 0 && (
          <div className="waiting">
            <div className="searching"><span className="searching-bar" /></div>
            <p className="muted center small">
              Waiting for requests… To test, open FAREPLAY in another tab, sign in as a rider and request a ride.
            </p>
          </div>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        {requests.map((r) => (
          <article key={r.id} className="request-card">
            <div className="request-top">
              <div>
                <p className="eyebrow">You earn</p>
                <div className="earn">{money(r.quote.driverFare)}</div>
                <p className="small muted">+ 100% of any tip</p>
              </div>
              <div className="right small muted">
                {miles(r.distanceMi)}<br />~{minutes(r.durationMin)}
              </div>
            </div>
            <div className="trip-points">
              <p><span className="rail-dot inline" /> {r.pickup.name}</p>
              <p><span className="rail-square inline" /> {r.dropoff.name}</p>
            </div>
            <p className="small muted">
              Rider {r.riderName.split(' ')[0]} pays {money(r.quote.total)} = your {money(r.quote.driverFare)} + FAREPLAY {money(r.quote.platformFee)}
            </p>
            <div className="btn-row">
              <button className="btn btn-secondary" onClick={() => service.declineRide(r.id, user.id)}>Decline</button>
              <button className="btn btn-primary grow" onClick={() => accept(r.id)}>Accept</button>
            </div>
          </article>
        ))}
        {online && <p className="fine-print center"><DemoBadge /> Location and dispatch are simulated.</p>}
      </section>
      <BottomNav role="driver" />
    </div>
  );
}
