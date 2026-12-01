import { DEMO_ROUTING } from '../config/pricing';

export interface LatLng {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_MI = 3958.8;

/** Great-circle distance in miles. */
export function haversineMiles(a: LatLng, b: LatLng): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MI * Math.asin(Math.min(1, Math.sqrt(h)));
}

export interface RouteEstimate {
  distanceMi: number;
  durationMin: number;
  /** 'demo' until a routing provider is connected. */
  source: 'demo';
}

/** Demo route estimate. Replaced by a real routing provider in Stage 5. */
export function estimateRoute(from: LatLng, to: LatLng): RouteEstimate {
  const distanceMi = round1(haversineMiles(from, to) * DEMO_ROUTING.roadFactor);
  // Integer math (tenths of a mile) so the result matches the server's exact decimals.
  const tenths = Math.round(distanceMi * 10);
  const durationMin = Math.max(3, Math.round((tenths * 6) / DEMO_ROUTING.avgSpeedMph) + DEMO_ROUTING.overheadMinutes);
  return { distanceMi, durationMin, source: 'demo' };
}

export function round1(n: number) {
  return Math.round(n * 10) / 10;
}
