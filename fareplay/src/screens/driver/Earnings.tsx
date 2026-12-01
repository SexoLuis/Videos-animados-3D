import { BottomNav } from '../../components/Nav';
import { DemoNote, Row, TopBar } from '../../components/ui';
import { dateTime, money } from '../../lib/format';
import { cents, driverPayout } from '../../lib/pricing';
import { service, useDb } from '../../state/service';
import { useUser } from '../../state/session';

export function Earnings() {
  useDb();
  const user = useUser();
  const done = service.ridesForDriver(user.id).filter((r) => r.status === 'completed');
  const fares = cents(done.reduce((s, r) => s + r.quote.driverFare, 0));
  const tips = cents(done.reduce((s, r) => s + r.quote.tip, 0));

  return (
    <div className="screen with-nav">
      <TopBar title="Earnings" />
      <div className="content stack">
        <div className="card navy">
          <p className="eyebrow light">Total earned</p>
          <div className="earn big light">{money(cents(fares + tips))}</div>
          <p className="small light-muted">{done.length} completed {done.length === 1 ? 'trip' : 'trips'}</p>
        </div>
        <div className="card">
          <Row label="Ride fares" sub="You keep 100% of the fare shown" value={money(fares)} />
          <Row label="Tips" sub="100% yours, always" value={money(tips)} />
          <Row label="FAREPLAY fees deducted" sub="The $1 fee is paid by the rider" value={money(0)} />
        </div>
        <p className="eyebrow">Trip history</p>
        <ul className="list">
          {done.length === 0 && <li className="muted empty">No completed trips yet.</li>}
          {done.map((r) => (
            <li key={r.id} className="list-item">
              <span className="grow">
                <strong>{r.pickup.name} → {r.dropoff.name}</strong>
                <small>{dateTime(r.createdAt)}{r.quote.tip ? ` · tip ${money(r.quote.tip)}` : ''}</small>
              </span>
              <span className="list-amount">{money(driverPayout(r.quote))}</span>
            </li>
          ))}
        </ul>
        <DemoNote>Payouts to drivers are not connected yet (Stage 6). No money has moved.</DemoNote>
      </div>
      <BottomNav role="driver" />
    </div>
  );
}
