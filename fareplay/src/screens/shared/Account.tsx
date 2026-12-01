import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/Nav';
import { Avatar, DemoBadge, Icon, Row, TopBar } from '../../components/ui';
import { PRICING } from '../../config/pricing';
import { initials, money } from '../../lib/format';
import { useState } from 'react';
import { service, useTapConfirm } from '../../state/service';
import { useUser } from '../../state/session';

export function Account() {
  const user = useUser();
  const nav = useNavigate();
  const [notice, setNotice] = useState('');
  const resetConfirm = useTapConfirm();

  return (
    <div className="screen with-nav">
      <TopBar title="Account" />
      <div className="content stack">
        <div className="card profile">
          <Avatar text={initials(user.name)} size={56} />
          <div>
            <div className="h3">{user.name}</div>
            <div className="muted">{user.email}</div>
            <span className="pill">{user.role === 'rider' ? 'Rider' : 'Driver'}</span>
          </div>
        </div>

        {user.driver && (
          <div className="card">
            <p className="eyebrow">Vehicle</p>
            <Row label={`${user.driver.vehicle.color} ${user.driver.vehicle.make} ${user.driver.vehicle.model}`} value={<span className="plate">{user.driver.vehicle.plate}</span>} />
            <Row label="Verification" value={<span className="pill pill-warn">Pending integration</span>} />
          </div>
        )}

        <div className="card">
          <p className="eyebrow">How FAREPLAY works</p>
          <Row label="FAREPLAY fee" value={`${money(PRICING.platformFee)} / ride`} />
          <Row label="Driver keeps" value="Full fare + 100% tips" />
          <Row label="Hidden fees" value="None" />
        </div>

        <div className="card">
          <p className="eyebrow">Safety & support</p>
          <button className="list-btn" onClick={() => setNotice('Support and incident reporting will be connected before launch. In an emergency, call 911.')}>
            <Icon name="shield" /> <span className="grow">Report a safety issue</span> <DemoBadge />
          </button>
          <button className="list-btn" onClick={() => setNotice('Help center coming soon.')}>
            <Icon name="info" /> <span className="grow">Help</span> <DemoBadge />
          </button>
          {notice && <p className="demo-note" role="status">{notice}</p>}
        </div>

        <button className="btn btn-secondary" onClick={async () => { await service.signOut(); nav('/', { replace: true }); }}>
          Sign out / switch account
        </button>
        {service.mode === 'demo' && (
          <button
            className="btn btn-text danger"
            onClick={async () => {
              if (resetConfirm.tap()) {
                await service.resetDemoData();
                nav('/', { replace: true });
              }
            }}
          >
            {resetConfirm.armed ? 'Tap again to erase all demo data' : 'Reset demo data'}
          </button>
        )}
        <p className="fine-print">FAREPLAY v0.1 · Early preview ({service.mode === 'demo' ? 'local demo mode' : 'connected'}). Name and brand are provisional.</p>
      </div>
      <BottomNav role={user.role} />
    </div>
  );
}
