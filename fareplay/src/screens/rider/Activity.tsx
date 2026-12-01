import { Link, Navigate, useParams } from 'react-router-dom';
import { BottomNav } from '../../components/Nav';
import { Receipt } from '../../components/RideParts';
import { Icon, TopBar } from '../../components/ui';
import { dateTime, money } from '../../lib/format';
import { STATUS_LABEL, isActive } from '../../lib/rideStatus';
import { service, useDb } from '../../state/service';
import { useUser } from '../../state/session';

export function Activity() {
  useDb();
  const user = useUser();
  const rides = service.ridesForRider(user.id);
  return (
    <div className="screen with-nav">
      <TopBar title="Activity" />
      <div className="content">
        {rides.length === 0 && (
          <div className="empty-state">
            <Icon name="clock" size={40} />
            <p>No rides yet.</p>
            <Link className="btn btn-primary" to="/rider/search">Plan a ride</Link>
          </div>
        )}
        <ul className="list">
          {rides.map((r) => (
            <li key={r.id}>
              <Link className="list-item" to={isActive(r.status) ? `/rider/ride/${r.id}` : `/rider/activity/${r.id}`}>
                <span className="suggestion-icon"><Icon name="car" size={18} /></span>
                <span className="grow">
                  <strong>{r.dropoff.name}</strong>
                  <small>{dateTime(r.createdAt)} · {STATUS_LABEL[r.status]}</small>
                </span>
                <span className="list-amount">{r.status === 'cancelled' ? '—' : money(r.quote.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <BottomNav role="rider" />
    </div>
  );
}

export function RideDetail() {
  useDb();
  const user = useUser();
  const { id } = useParams();
  const ride = service.getRide(id);
  if (!ride || ride.riderId !== user.id) return <Navigate to="/rider/activity" replace />;
  return (
    <div className="screen">
      <TopBar back="/rider/activity" title="Ride details" />
      <div className="content"><Receipt ride={ride} /></div>
    </div>
  );
}
