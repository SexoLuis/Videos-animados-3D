import { BottomNav } from '../../components/Nav';
import { DemoBadge, DemoNote, Icon, Row, TopBar } from '../../components/ui';
import { money } from '../../lib/format';
import { cents } from '../../lib/pricing';
import { service, useDb } from '../../state/service';
import { useUser } from '../../state/session';

export function Wallet() {
  useDb();
  const user = useUser();
  const done = service.ridesForRider(user.id).filter((r) => r.status === 'completed');
  const sum = (f: (q: (typeof done)[number]['quote']) => number) => cents(done.reduce((s, r) => s + f(r.quote), 0));

  return (
    <div className="screen with-nav">
      <TopBar title="Wallet" />
      <div className="content stack">
        <div className="card navy">
          <p className="eyebrow light">Payment method</p>
          <div className="pay-card">
            <Icon name="wallet" />
            <span className="grow">Demo payment</span>
            <DemoBadge />
          </div>
          <p className="small light-muted">Cards are not connected yet. FAREPLAY will never store card numbers itself — a certified payment provider will handle them (Stage 6).</p>
        </div>

        <div className="card">
          <p className="eyebrow">Your rides so far</p>
          <Row label="Completed rides" value={done.length} />
          <Row label="Paid to drivers (fares)" value={money(sum((q) => q.driverFare))} />
          <Row label="Tips (100% to drivers)" value={money(sum((q) => q.tip))} />
          <Row label="FAREPLAY fees" sub="$1 per ride" value={money(sum((q) => q.platformFee))} />
          <Row label="Total" value={money(sum((q) => q.total))} strong />
        </div>
        <DemoNote>Amounts are recorded for testing only. No money has moved.</DemoNote>
      </div>
      <BottomNav role="rider" />
    </div>
  );
}
