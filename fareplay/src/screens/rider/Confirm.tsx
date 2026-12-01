import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { DemoMap } from '../../components/DemoMap';
import { FareBreakdown } from '../../components/FareBreakdown';
import { DemoBadge, Icon, TopBar } from '../../components/ui';
import { miles, minutes, money } from '../../lib/format';
import { findPlace } from '../../lib/places';
import { streetPath } from '../../lib/rideProgress';
import { errorMessage, service } from '../../state/service';
import { useUser } from '../../state/session';

export function Confirm() {
  const user = useUser();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const from = findPlace(params.get('from'));
  const to = findPlace(params.get('to'));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const est = useMemo(() => {
    if (!from || !to || from.id === to.id) return null;
    return service.quote(from, to);
  }, [from, to]);

  if (!from || !to || !est) return <Navigate to="/rider/search" replace />;

  function request() {
    setBusy(true);
    try {
      const ride = service.requestRide(user.id, from!, to!);
      nav(`/rider/ride/${ride.id}`, { replace: true });
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <div className="screen map-screen">
      <DemoMap
        markers={[
          { id: 'a', at: from, kind: 'pickup' },
          { id: 'b', at: to, kind: 'dropoff' },
        ]}
        route={streetPath(from, to)}
        visible={0.3}
      />
      <div className="map-top"><TopBar back="/rider/search" /></div>
      <section className="sheet sheet-tall">
        <div className="sheet-handle" />
        <div className="trip-summary">
          <div className="trip-points">
            <p><span className="rail-dot inline" /> {from.name}</p>
            <p><span className="rail-square inline" /> {to.name}</p>
          </div>
          <div className="muted small">{miles(est.distanceMi)} · ~{minutes(est.durationMin)} <DemoBadge label="Estimate" /></div>
        </div>

        <div className="option selected">
          <span className="option-icon"><Icon name="car" /></span>
          <span className="grow">
            <strong>FAREPLAY</strong>
            <small>Up to 4 riders · standard car</small>
          </span>
          <span className="option-price">{money(est.quote.total)}</span>
        </div>

        <FareBreakdown quote={est.quote} showTip={false} />

        <div className="pay-method">
          <Icon name="wallet" />
          <span className="grow">Demo payment — no card is charged</span>
          <DemoBadge />
        </div>

        <p className="fine-print center">The price you see is the price you pay. Tips are optional and 100% go to your driver.</p>
        <div className="sheet-cta">
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={request}>
            Request FAREPLAY · {money(est.quote.total)}
          </button>
        </div>
      </section>
    </div>
  );
}
