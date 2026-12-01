import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { DemoMap, type MapMarker } from '../../components/DemoMap';
import { DriverCard, ProgressSteps, Receipt, TipPicker, TripPoints } from '../../components/RideParts';
import { DemoBadge, DemoNote } from '../../components/ui';
import { money } from '../../lib/format';
import { driverPosition, etaMinutes, streetPath } from '../../lib/rideProgress';
import { RIDER_CAN_CANCEL, STATUS_LABEL } from '../../lib/rideStatus';
import { service, useAction, useDb, useNow, useTapConfirm } from '../../state/service';
import { useUser } from '../../state/session';

export function ActiveRide() {
  useDb();
  const now = useNow(500);
  const user = useUser();
  const nav = useNavigate();
  const { id } = useParams();
  const { busy, error, run } = useAction();
  const cancelConfirm = useTapConfirm();
  const ride = service.getRide(id);

  if (!ride || ride.riderId !== user.id) return <Navigate to="/rider" replace />;

  const driverAt = driverPosition(ride, now);
  const eta = etaMinutes(ride, now);
  const onTrip = ride.status === 'picked_up' || ride.status === 'in_progress';
  const markers: MapMarker[] = [
    { id: 'a', at: ride.pickup, kind: 'pickup' },
    { id: 'b', at: ride.dropoff, kind: 'dropoff' },
  ];
  if (driverAt && ride.status !== 'completed') markers.push({ id: 'd', at: driverAt, kind: 'driver' });
  const route = onTrip || ride.status === 'completed' || ride.status === 'requested'
    ? streetPath(ride.pickup, ride.dropoff)
    : ride.driver ? streetPath(ride.driver.start, ride.pickup) : undefined;
  const fit = ride.driver && !onTrip && ride.status !== 'completed'
    ? [ride.driver.start, ride.pickup]
    : [ride.pickup, ride.dropoff];

  function cancel() {
    if (!cancelConfirm.tap()) return;
    void run(() => service.cancelRide(ride!.id));
  }

  const finished = ride.status === 'completed' || ride.status === 'cancelled';

  return (
    <div className="screen map-screen">
      <DemoMap markers={markers} route={route} fit={fit} visible={finished ? 0.3 : 0.44} />
      <section className={`sheet${finished ? ' sheet-tall' : ''}`}>
        <div className="sheet-handle" />
        {finished ? (
          <div className="stack">
            <Receipt ride={ride} />
            {ride.status === 'completed' && <TipPicker ride={ride} />}
            <div className="sheet-cta">
              <button className="btn btn-primary btn-lg" onClick={() => nav('/rider', { replace: true })}>Done</button>
            </div>
          </div>
        ) : (
          <div className="stack">
            <div className="status-head">
              <div>
                <h2 className="h2" aria-live="polite">{STATUS_LABEL[ride.status]}</h2>
                {eta !== undefined && (
                  <p className="muted">
                    {ride.status === 'in_progress' ? `Arriving in ~${eta} min` : `Driver ~${eta} min away`} <DemoBadge label="Simulated" />
                  </p>
                )}
              </div>
              <div className="price-tag">{money(ride.quote.total)}</div>
            </div>

            {ride.status === 'requested' ? (
              <>
                <div className="searching"><span className="searching-bar" /></div>
                <TripPoints ride={ride} />
                {ride.wantsSimulatedDriver ? (
                  <DemoNote>Connecting you with the simulated demo driver…</DemoNote>
                ) : (
                  <div className="card soft stack-sm">
                    <p className="small">
                      Your request is visible to drivers who are online. To test, open FAREPLAY in another tab and sign in as a driver —
                      or use the built-in demo driver.
                    </p>
                    <button className="btn btn-secondary" disabled={busy} onClick={() => void run(() => service.useSimulatedDriver(ride.id))}>
                      Use simulated demo driver
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <ProgressSteps ride={ride} />
                <DriverCard ride={ride} />
                <TripPoints ride={ride} />
              </>
            )}

            {error && <p className="error" role="alert">{error}</p>}
            {RIDER_CAN_CANCEL.includes(ride.status) && (
              <button className="btn btn-text danger" disabled={busy} onClick={cancel}>
                {cancelConfirm.armed ? 'Tap again to cancel (no charge)' : 'Cancel ride'}
              </button>
            )}
            {ride.driver?.simulated && <p className="fine-print center">Driver, vehicle and movement are simulated for this demo.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
