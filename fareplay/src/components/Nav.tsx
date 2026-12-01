import { NavLink } from 'react-router-dom';
import { Icon } from './ui';

const RIDER = [
  { to: '/rider', icon: 'home', label: 'Ride', end: true },
  { to: '/rider/activity', icon: 'clock', label: 'Activity' },
  { to: '/rider/wallet', icon: 'wallet', label: 'Wallet' },
  { to: '/account', icon: 'user', label: 'Account' },
];
const DRIVER = [
  { to: '/driver', icon: 'car', label: 'Drive', end: true },
  { to: '/driver/earnings', icon: 'chart', label: 'Earnings' },
  { to: '/account', icon: 'user', label: 'Account' },
];

export function BottomNav({ role }: { role: 'rider' | 'driver' }) {
  const items = role === 'rider' ? RIDER : DRIVER;
  return (
    <nav className="bottom-nav" aria-label="Main">
      {items.map((i) => (
        <NavLink key={i.to} to={i.to} end={i.end} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <Icon name={i.icon} />
          <span>{i.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
