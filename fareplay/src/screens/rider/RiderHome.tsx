import { Link, Navigate, useNavigate } from 'react-router-dom';
import { DemoMap } from '../../components/DemoMap';
import { BottomNav } from '../../components/Nav';
import { Avatar, Icon } from '../../components/ui';
import { initials } from '../../lib/format';
import { DEMO_CURRENT_LOCATION, DEMO_PLACES } from '../../lib/places';
import { service, useDb } from '../../state/service';
import { useUser } from '../../state/session';

const SUGGESTED = ['carytown', 'ric-airport', 'scotts-addition', 'main-st-station'];

export function RiderHome() {
  useDb();
  const user = useUser();
  const nav = useNavigate();
  const active = service.activeRideForRider(user.id);
  if (active) return <Navigate to={`/rider/ride/${active.id}`} replace />;

  const recent = Array.from(new Map(service.ridesForRider(user.id).map((r) => [r.dropoff.id, r.dropoff])).values()).slice(0, 2);
  const suggestions = recent.length ? recent : DEMO_PLACES.filter((p) => SUGGESTED.includes(p.id)).slice(0, 3);
  const firstName = user.name.split(' ')[0];

  return (
    <div className="screen map-screen with-nav">
      <DemoMap markers={[{ id: 'me', at: DEMO_CURRENT_LOCATION, kind: 'me' }]} minSpan={2} visible={0.38} />
      <div className="map-top">
        <Link to="/account" aria-label="Account"><Avatar text={initials(user.name)} size={42} /></Link>
      </div>
      <section className="sheet">
        <div className="sheet-handle" />
        <p className="greeting">Hi {firstName} 👋</p>
        <button className="where-to" onClick={() => nav('/rider/search')}>
          <Icon name="search" />
          <span>Where to?</span>
        </button>
        <p className="location-line">
          <Icon name="dot" size={18} /> Pickup: <strong>{DEMO_CURRENT_LOCATION.name}</strong>
          <span className="muted"> · demo location (GPS not connected)</span>
        </p>
        <div className="suggestions">
          {suggestions.map((p) => (
            <button key={p.id} className="suggestion" onClick={() => nav(`/rider/confirm?from=${DEMO_CURRENT_LOCATION.id}&to=${p.id}`)}>
              <span className="suggestion-icon"><Icon name={recent.length ? 'clock' : 'pin'} size={18} /></span>
              <span className="grow">
                <strong>{p.name}</strong>
                <small>{p.address}</small>
              </span>
              <Icon name="chevron" size={18} />
            </button>
          ))}
        </div>
      </section>
      <BottomNav role="rider" />
    </div>
  );
}
