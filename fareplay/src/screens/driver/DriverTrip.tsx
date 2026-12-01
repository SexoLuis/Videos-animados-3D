import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { DemoMap, type MapMarker } from '../../components/DemoMap';
import { ProgressSteps, TripPoints } from '../../components/RideParts';
import { Avatar, DemoBadge, Row } from '../../components/ui';
import { initials, money } from '../../lib/format';
import { driverPayout } from '../../lib/pricing';
import { driverPosition, etaMinutes, streetPath } from '../../lib/rideProgress';
import { DRIVER_ACTION_LABEL, STATUS_LABEL } from '../../lib/rideStatus';
import { errorMessage, service, useDb, useNow } from '../../state/service';
import { useUser } from '../../state/session';

const DRIVER_STATUS: Record<string, string> = {
  accepted: 'Ride accepted',
  driver_en_route: 'Heading to pickup',
  picked_up: 'Passenger on board',
  in_progress: 'Trip in progress',
};

export function DriverTrip() {
  useDb();
  const now = useNow(500);
  const user = useUser();
  const nav = useNavigate();
  const { id } = useParams();
  const [error, setError] = useState('');
  const ride = service.getRide(id);
  if (!ride || ride.driver?.id !== user.id) return <Navigate to="/driver" replace />;

  const at = driverPosition(ride, now);
  const toPickup = ride.status === 'accepted' || ride.status === 'driver_en_route';
  const markers: MapMarker[] = [
    { id: 'a', at: ride.pickup, kind: 'pickup' },
    { id: 'b', at: ride.dropoff, kind: 'dropoff' },
  ];
  if (at && ride.status !== 'completed' && ride.status !== 'cancelled') markers.push({ id: 'd', at, kind: 'driver' });
  const eta = etaMinutes(ride, now);
  const action = DRIVER_ACTION_LABEL[ride.status];

  function act(fn: () => void) {
    try { fn(); setError(''); } catch (e) { setError(errorMessage(e)); }
  }

  if (ride.status === 'completed' || ride.status === 'cancelled') {
    return (
      <div className="screen">
        <div className="content stack done-screen">
          {ride.status === 'completed' ? (
            <>
              <p className="eyebrow">Trip complete</p>
              <div className="earn big">{money(driverPayout(ride.quote))}</div>
              <p className="muted">Your earnings for this trip</p>
              <div className="card">
                <Row label="Ride fare (100% yours)" value={money(ride.quote.driverFare)} />
                <Row label="Tip (100% yours)" sub="The rider can add a tip after the ride" value={money(ride.quote.tip)} />
                <Row label="Rider paid" sub={`Includes FAREPLAY's flat ${money(ride.quote.platformFee)} fee`} value={money(ride.quote.total)} />
              </div>
              <p className="demo-note"><DemoBadge /> Payout recorded for the demo only — no money has moved.</p>
            </>
          ) : (
            <>
              <h2 className="h2">Trip cancelled</h2>
              <p className="muted">Cancelled by {ride.cancelledBy === 'rider' ? 'the rider' : 'you'}.</p>
            </>
          )}
          <button className="btn btn-primary btn-lg" onClick={() => nav('/driver', { replace: true })}>Back to driving</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen map-screen">
      <DemoMap
        markers={markers}
        route={toPickup ? streetPath(ride.driver!.start, ride.pickup) : streetPath(ride.pickup, ride.dropoff)}
        fit={toPickup ? [ride.driver!.start, ride.pickup] : [ride.pickup, ride.dropoff]}
        visible={0.4}
      />
      <section className="sheet">
        <div className="sheet-handle" />
        <div className="status-head">
          <div>
            <h2 className="h2" aria-live="polite">{DRIVER_STATUS[ride.status] ?? STATUS_LABEL[ride.status]}</h2>
            {eta !== undefined && <p className="muted">~{eta} min {toPickup ? 'to pickup' : 'to destination'} <DemoBadge label="Simulated" /></p>}
          </div>
          <div className="price-tag mint">{money(ride.quote.driverFare)}</div>
        </div>
        <ProgressSteps ride={ride} />
        <div className="person-card">
          <Avatar text={initials(ride.riderName)} />
          <div className="grow"><strong>{ride.riderName}</strong><small>Rider</small></div>
        </div>
        <TripPoints ride={ride} />
        {error && <p className="error" role="alert">{error}</p>}
        {action && (
          <button className="btn btn-primary btn-lg" onClick={() => act(() => service.advanceRide(ride.id, user.id))}>
            {action}
          </button>
        )}
        {(ride.status === 'accepted' || ride.status === 'driver_en_route') && (
          <button
            className="btn btn-text danger"
            onClick={() => confirm('Cancel this trip?') && act(() => service.cancelRide(ride.id, 'driver', user.id))}
          >
            Cancel trip
          </button>
        )}
      </section>
    </div>
  );
}
