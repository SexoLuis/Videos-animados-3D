import type { LatLng } from './geo';
import type { Ride } from '../services/types';
import { SIM_TIMINGS } from '../services/rideService';

/** Seconds a real (non-simulated) driver's marker takes to animate a leg in the demo. */
const DEMO_LEG_MS = { driver_en_route: 20000, in_progress: 30000 } as const;

const lerp = (a: LatLng, b: LatLng, t: number): LatLng => ({
  lat: a.lat + (b.lat - a.lat) * t,
  lng: a.lng + (b.lng - a.lng) * t,
});

/** Two-segment "street-like" path between points (horizontal, then vertical). */
export function streetPath(a: LatLng, b: LatLng): LatLng[] {
  return [a, { lat: a.lat, lng: b.lng }, b];
}

export function along(path: LatLng[], t: number): LatLng {
  const clamped = Math.min(1, Math.max(0, t));
  const lens = path.slice(1).map((p, i) => Math.hypot(p.lat - path[i]!.lat, p.lng - path[i]!.lng));
  const total = lens.reduce((s, l) => s + l, 0) || 1;
  let d = clamped * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]! || i === lens.length - 1) return lerp(path[i]!, path[i + 1]!, lens[i] ? Math.min(1, d / lens[i]!) : 1);
    d -= lens[i]!;
  }
  return path[path.length - 1]!;
}

function legDuration(ride: Ride, status: 'driver_en_route' | 'in_progress') {
  return ride.driver?.simulated ? SIM_TIMINGS[status]! : DEMO_LEG_MS[status];
}

/**
 * SIMULATED driver position for the demo map (no real GPS yet).
 * Returns undefined when there is no driver.
 */
export function driverPosition(ride: Ride, now: number): LatLng | undefined {
  const d = ride.driver;
  if (!d) return undefined;
  const elapsed = now - ride.statusAt;
  switch (ride.status) {
    case 'accepted':
      return d.start;
    case 'driver_en_route':
      return along(streetPath(d.start, ride.pickup), elapsed / legDuration(ride, 'driver_en_route'));
    case 'picked_up':
      return ride.pickup;
    case 'in_progress':
      return along(streetPath(ride.pickup, ride.dropoff), elapsed / legDuration(ride, 'in_progress'));
    case 'completed':
      return ride.dropoff;
    default:
      return undefined;
  }
}

/** Simulated minutes remaining for the current leg. */
export function etaMinutes(ride: Ride, now: number): number | undefined {
  const elapsed = now - ride.statusAt;
  if (ride.status === 'driver_en_route') {
    const frac = Math.min(1, elapsed / legDuration(ride, 'driver_en_route'));
    return Math.max(1, Math.round(4 * (1 - frac)));
  }
  if (ride.status === 'accepted') return 4;
  if (ride.status === 'in_progress') {
    const frac = Math.min(1, elapsed / legDuration(ride, 'in_progress'));
    return Math.max(1, Math.round(ride.durationMin * (1 - frac)));
  }
  return undefined;
}
