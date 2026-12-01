import { useState } from 'react';
import { PRICING } from '../config/pricing';
import { dateTime, initials, miles, money } from '../lib/format';
import { PROGRESS_STEPS, STATUS_LABEL, stepIndex } from '../lib/rideStatus';
import type { Ride } from '../services/types';
import { errorMessage, service } from '../state/service';
import { FareBreakdown } from './FareBreakdown';
import { Avatar, DemoBadge } from './ui';

export function ProgressSteps({ ride }: { ride: Ride }) {
  const current = stepIndex(ride.status);
  return (
    <ol className="steps" aria-label="Trip progress">
      {PROGRESS_STEPS.map((s, i) => (
        <li key={s.status} className={i < current ? 'done' : i === current ? 'current' : ''}>
          <span className="step-dot" />
          <span className="step-label">{s.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function DriverCard({ ride }: { ride: Ride }) {
  const d = ride.driver;
  if (!d) return null;
  return (
    <div className="person-card">
      <Avatar text={initials(d.name)} />
      <div className="grow">
        <strong>{d.name}</strong>
        <small>{d.vehicle.color} {d.vehicle.make} {d.vehicle.model}</small>
      </div>
      <span className="plate">{d.vehicle.plate}</span>
    </div>
  );
}

export function TripPoints({ ride }: { ride: Ride }) {
  return (
    <div className="trip-points">
      <p><span className="rail-dot inline" /> {ride.pickup.name}</p>
      <p><span className="rail-square inline" /> {ride.dropoff.name}</p>
    </div>
  );
}

export function TipPicker({ ride, riderId }: { ride: Ride; riderId: string }) {
  const [error, setError] = useState('');
  return (
    <div className="tip-picker">
      <p className="eyebrow">Add a tip · 100% goes to {ride.driver?.name.split(' ')[0] ?? 'your driver'}</p>
      <div className="chips">
        {PRICING.tipPresets.map((t) => (
          <button
            key={t}
            className={`chip${ride.quote.tip === t ? ' chip-on' : ''}`}
            onClick={() => {
              try { service.setTip(ride.id, riderId, t); setError(''); } catch (e) { setError(errorMessage(e)); }
            }}
          >
            {t === 0 ? 'No tip' : money(t)}
          </button>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export function Receipt({ ride }: { ride: Ride }) {
  return (
    <div className="stack">
      <div className="receipt-head">
        <div>
          <div className="h3">{STATUS_LABEL[ride.status]}</div>
          <div className="muted small">{dateTime(ride.createdAt)} · {miles(ride.distanceMi)}</div>
        </div>
        <div className="h2">{money(ride.status === 'cancelled' ? 0 : ride.quote.total)}</div>
      </div>
      <TripPoints ride={ride} />
      {ride.driver && <DriverCard ride={ride} />}
      {ride.status === 'completed' && (
        <>
          <FareBreakdown quote={ride.quote} />
          <p className="demo-note"><DemoBadge /> Payment recorded for the demo only — no card was charged.</p>
        </>
      )}
      {ride.status === 'cancelled' && (
        <p className="muted">Cancelled by {ride.cancelledBy === 'driver' ? 'the driver' : 'you'}. No charge.</p>
      )}
    </div>
  );
}
