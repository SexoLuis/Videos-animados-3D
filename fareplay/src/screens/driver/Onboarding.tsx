import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { DemoBadge, DemoNote, Icon, TopBar } from '../../components/ui';
import { service, useAction } from '../../state/service';
import { useUser } from '../../state/session';

const CHECKS = [
  "Driver's license",
  'Background check',
  'Vehicle insurance',
  'Vehicle registration',
  'Vehicle inspection',
];

export function Onboarding() {
  useUser();
  const nav = useNavigate();
  const [v, setV] = useState({ make: '', model: '', color: '', plate: '' });
  const { busy, error, run } = useAction();

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(async () => {
      await service.completeDriverOnboarding(v);
      nav('/driver', { replace: true });
    });
  }

  const field = (k: keyof typeof v, label: string, ph: string) => (
    <label className="field">
      <span>{label}</span>
      <input value={v[k]} placeholder={ph} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
    </label>
  );

  return (
    <div className="screen">
      <TopBar title="Become a driver" />
      <form className="content stack" onSubmit={submit} noValidate>
        <h2 className="h2">Your vehicle</h2>
        <div className="grid-2">
          {field('make', 'Make', 'Toyota')}
          {field('model', 'Model', 'Camry')}
          {field('color', 'Color', 'Gray')}
          {field('plate', 'License plate', 'ABC1234')}
        </div>

        <div className="card">
          <p className="eyebrow">Documents & checks</p>
          {CHECKS.map((c) => (
            <div key={c} className="list-btn static">
              <Icon name="doc" /> <span className="grow">{c}</span> <span className="pill pill-warn">Pending</span>
            </div>
          ))}
        </div>
        <DemoNote>
          Document upload and verification are not integrated yet. In this demo you can drive without them — <strong>real drivers must be
          verified before any real ride.</strong>
        </DemoNote>

        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>Save and continue <DemoBadge /></button>
      </form>
    </div>
  );
}
