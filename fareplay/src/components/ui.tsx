import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export function DemoBadge({ label = 'Demo' }: { label?: string }) {
  return <span className="demo-badge" title="Demo feature — not connected to real services">{label}</span>;
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="demo-note">
      <span className="demo-badge">Demo</span> {children}
    </p>
  );
}

export function TopBar({ title, back, right }: { title?: string; back?: string | true; right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <header className="topbar">
      {back ? (
        <button className="icon-btn" aria-label="Back" onClick={() => (back === true ? nav(-1) : nav(back))}>
          <Icon name="back" />
        </button>
      ) : (
        <span className="icon-spacer" />
      )}
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">{right ?? <span className="icon-spacer" />}</div>
    </header>
  );
}

export function Avatar({ text, size = 44 }: { text: string; size?: number }) {
  return (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {text}
    </span>
  );
}

export function Row({ label, value, sub, strong }: { label: ReactNode; value: ReactNode; sub?: ReactNode; strong?: boolean }) {
  return (
    <div className={`row${strong ? ' row-strong' : ''}`}>
      <div>
        <div>{label}</div>
        {sub && <div className="row-sub">{sub}</div>}
      </div>
      <div className="row-value">{value}</div>
    </div>
  );
}

const PATHS: Record<string, string> = {
  back: 'M15 18l-6-6 6-6',
  search: 'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm10 2-4.35-4.35',
  car: 'M5 17h14M6 17v2m12-2v2M4 13l2-5a2 2 0 0 1 2-1.4h8A2 2 0 0 1 18 8l2 5v4H4v-4zm3 1.5h.01M17 14.5h.01',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  wallet: 'M3 7a2 2 0 0 1 2-2h13v4M3 7v10a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zm14 7h.01',
  user: 'M20 21a8 8 0 0 0-16 0m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  dot: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  check: 'M5 12l5 5L20 7',
  x: 'M6 6l12 12M18 6 6 18',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z',
  info: 'M12 16v-4m0-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  chevron: 'M9 6l6 6-6 6',
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z',
  swap: 'M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3',
  power: 'M12 3v9m6.4-5.4a9 9 0 1 1-12.8 0',
  doc: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5zm0 0v5h5',
};

export function Icon({ name, size = 22 }: { name: keyof typeof PATHS | string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
