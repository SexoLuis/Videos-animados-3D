/**
 * RideService — the single data API the UI talks to.
 *
 * Current implementation: LOCAL DEMO BACKEND.
 *   Data lives in this browser's localStorage. Tabs of the same browser stay in
 *   sync in real time (via the `storage` event), so you can open the rider app
 *   in one tab and the driver app in another. Nothing leaves the device; no
 *   real accounts, payments, GPS or dispatch.
 *
 * Stage 3 replaces this file's internals with Supabase (Postgres + Auth +
 * Realtime) while keeping the same method signatures.
 */
import { estimateRoute, type LatLng } from '../lib/geo';
import type { Place } from '../lib/places';
import { quoteFare, withTip } from '../lib/pricing';
import { NEXT_STATUS, RIDER_CAN_CANCEL, isActive } from '../lib/rideStatus';
import type { DbState, Ride, RideStatus, Role, User, Vehicle } from './types';

export const STORAGE_KEY = 'fareplay.demo.db.v1';

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class ServiceError extends Error {}

const EMPTY: DbState = { version: 1, users: [], rides: [] };

/** Timings for the simulated demo driver (ms spent in each status). */
export const SIM_TIMINGS: Partial<Record<RideStatus, number>> = {
  requested: 3000,
  accepted: 2000,
  driver_en_route: 9000,
  picked_up: 2500,
  in_progress: 12000,
};

export const SIM_DRIVER = {
  id: 'sim-driver',
  name: 'Jordan (demo driver)',
  vehicle: { make: 'Toyota', model: 'Camry', color: 'Gray', plate: 'DEMO-123' } satisfies Vehicle,
};

function uid(prefix: string) {
  const rnd = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `${prefix}_${rnd.replace(/-/g, '').slice(0, 12)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(s: string, max = 60) {
  return s.replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Point a short distance from `p` — where a driver is when they accept. */
function nearby(p: LatLng, seed: string): LatLng {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  const angle = ((h >>> 0) % 360) * (Math.PI / 180);
  const d = 0.012;
  return { lat: p.lat + Math.sin(angle) * d, lng: p.lng + Math.cos(angle) * d * 1.25 };
}

export class LocalDemoRideService {
  private state: DbState;
  private listeners = new Set<() => void>();

  constructor(private storage: KeyValueStorage, private now: () => number = Date.now) {
    this.state = this.read();
  }

  // ---------- store plumbing ----------
  private read(): DbState {
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return EMPTY;
      const parsed = JSON.parse(raw) as DbState;
      if (parsed?.version !== 1 || !Array.isArray(parsed.users) || !Array.isArray(parsed.rides)) return EMPTY;
      return parsed;
    } catch {
      return EMPTY;
    }
  }

  /** Re-read storage (another tab may have written) and notify if changed. */
  sync() {
    const next = this.read();
    if (JSON.stringify(next) !== JSON.stringify(this.state)) {
      this.state = next;
      this.emit();
    }
  }

  private mutate<T>(fn: (draft: DbState) => T): T {
    const draft = structuredClone(this.read());
    const result = fn(draft);
    this.state = draft;
    this.storage.setItem(STORAGE_KEY, JSON.stringify(draft));
    this.emit();
    return result;
  }

  private emit() {
    this.listeners.forEach((l) => l());
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = () => this.state;

  // ---------- users ----------
  createUser(input: { name: string; email: string; role: Role }): User {
    const name = clean(input.name);
    const email = clean(input.email, 120).toLowerCase();
    if (name.length < 2) throw new ServiceError('Please enter your name.');
    if (!EMAIL_RE.test(email)) throw new ServiceError('Please enter a valid email.');
    return this.mutate((db) => {
      const existing = db.users.find((u) => u.email === email && u.role === input.role);
      if (existing) return existing;
      const user: User = { id: uid('usr'), name, email, role: input.role, createdAt: this.now() };
      db.users.push(user);
      return user;
    });
  }

  getUser(id: string | null | undefined) {
    return this.state.users.find((u) => u.id === id);
  }

  completeDriverOnboarding(userId: string, vehicle: Vehicle): User {
    const v: Vehicle = {
      make: clean(vehicle.make, 30),
      model: clean(vehicle.model, 30),
      color: clean(vehicle.color, 20),
      plate: clean(vehicle.plate, 10).toUpperCase(),
    };
    if (!v.make || !v.model || !v.color || v.plate.length < 2) throw new ServiceError('Please complete all vehicle fields.');
    return this.mutate((db) => {
      const u = db.users.find((x) => x.id === userId);
      if (!u || u.role !== 'driver') throw new ServiceError('Driver account not found.');
      u.driver = { vehicle: v, verification: 'pending_integration', online: false, location: { lat: 37.548, lng: -77.46 } };
      return u;
    });
  }

  setDriverOnline(userId: string, online: boolean) {
    this.mutate((db) => {
      const u = db.users.find((x) => x.id === userId);
      if (!u?.driver) throw new ServiceError('Finish driver onboarding first.');
      u.driver.online = online;
    });
  }

  // ---------- rides ----------
  quote(pickup: Place, dropoff: Place) {
    if (pickup.id === dropoff.id) throw new ServiceError('Pickup and destination must be different.');
    const route = estimateRoute(pickup, dropoff);
    return { ...route, quote: quoteFare(route.distanceMi, route.durationMin) };
  }

  requestRide(riderId: string, pickup: Place, dropoff: Place): Ride {
    const { distanceMi, durationMin, quote } = this.quote(pickup, dropoff);
    return this.mutate((db) => {
      const rider = db.users.find((u) => u.id === riderId);
      if (!rider || rider.role !== 'rider') throw new ServiceError('Rider account not found.');
      if (db.rides.some((r) => r.riderId === riderId && isActive(r.status)))
        throw new ServiceError('You already have an active ride.');
      const t = this.now();
      const ride: Ride = {
        id: uid('ride'),
        riderId,
        riderName: rider.name,
        pickup,
        dropoff,
        distanceMi,
        durationMin,
        quote,
        status: 'requested',
        statusAt: t,
        history: [{ status: 'requested', at: t }],
        createdAt: t,
        declinedBy: [],
        wantsSimulatedDriver: false,
      };
      db.rides.push(ride);
      return ride;
    });
  }

  getRide(id: string | undefined) {
    return this.state.rides.find((r) => r.id === id);
  }

  /** Requests a driver should see: open, not declined by them. */
  openRequestsFor(driverId: string) {
    return this.state.rides.filter((r) => r.status === 'requested' && !r.wantsSimulatedDriver && !r.declinedBy.includes(driverId));
  }

  private setStatus(r: Ride, status: RideStatus) {
    const t = this.now();
    r.status = status;
    r.statusAt = t;
    r.history.push({ status, at: t });
    if (status === 'completed') r.payment = { status: 'demo_not_charged', recordedAt: t };
  }

  acceptRide(rideId: string, driverId: string): Ride {
    return this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      const d = db.users.find((u) => u.id === driverId);
      if (!r) throw new ServiceError('Ride not found.');
      if (r.status !== 'requested') throw new ServiceError('This request is no longer available.');
      if (!d?.driver) throw new ServiceError('Finish driver onboarding first.');
      if (!d.driver.online) throw new ServiceError('Go online to accept rides.');
      if (db.rides.some((x) => x.driver?.id === driverId && isActive(x.status)))
        throw new ServiceError('Finish your current trip first.');
      r.driver = { id: d.id, name: d.name, vehicle: d.driver.vehicle, start: nearby(r.pickup, r.id), simulated: false };
      this.setStatus(r, 'accepted');
      return r;
    });
  }

  declineRide(rideId: string, driverId: string) {
    this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      if (r && !r.declinedBy.includes(driverId)) r.declinedBy.push(driverId);
    });
  }

  /** Driver moves the trip to its next status. */
  advanceRide(rideId: string, driverId: string): Ride {
    return this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      if (!r || r.driver?.id !== driverId) throw new ServiceError('Ride not found.');
      const next = NEXT_STATUS[r.status];
      if (!next) throw new ServiceError('This trip cannot be advanced.');
      this.setStatus(r, next);
      return r;
    });
  }

  cancelRide(rideId: string, by: Role, userId: string) {
    this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      if (!r) throw new ServiceError('Ride not found.');
      const owns = by === 'rider' ? r.riderId === userId : r.driver?.id === userId;
      if (!owns) throw new ServiceError('Not allowed.');
      const allowed = by === 'rider' ? RIDER_CAN_CANCEL : (['accepted', 'driver_en_route'] as RideStatus[]);
      if (!allowed.includes(r.status)) throw new ServiceError('This ride can no longer be cancelled.');
      r.cancelledBy = by;
      this.setStatus(r, 'cancelled');
    });
  }

  /** Tip after a completed ride — 100% goes to the driver. */
  setTip(rideId: string, riderId: string, tip: number) {
    if (!(tip >= 0 && tip <= 500)) throw new ServiceError('Invalid tip amount.');
    this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      if (!r || r.riderId !== riderId) throw new ServiceError('Ride not found.');
      if (r.status !== 'completed') throw new ServiceError('You can tip after the ride is completed.');
      r.quote = withTip(r.quote, tip);
    });
  }

  // ---------- simulated demo driver ----------
  useSimulatedDriver(rideId: string, riderId: string) {
    this.mutate((db) => {
      const r = db.rides.find((x) => x.id === rideId);
      if (!r || r.riderId !== riderId) throw new ServiceError('Ride not found.');
      if (r.status !== 'requested') return;
      r.wantsSimulatedDriver = true;
      r.statusAt = this.now();
    });
  }

  /** Advances simulated rides whose current step has elapsed. Idempotent. */
  tickSimulation() {
    const t = this.now();
    const due = this.state.rides.some(
      (r) => r.wantsSimulatedDriver && isActive(r.status) && t - r.statusAt >= (SIM_TIMINGS[r.status] ?? Infinity),
    );
    if (!due) return;
    this.mutate((db) => {
      for (const r of db.rides) {
        if (!r.wantsSimulatedDriver || !isActive(r.status)) continue;
        const wait = SIM_TIMINGS[r.status];
        if (wait === undefined || t - r.statusAt < wait) continue;
        if (r.status === 'requested') {
          r.driver = { ...SIM_DRIVER, start: nearby(r.pickup, r.id), simulated: true };
          this.setStatus(r, 'accepted');
        } else {
          const next = NEXT_STATUS[r.status];
          if (next) this.setStatus(r, next);
        }
      }
    });
  }

  // ---------- queries ----------
  ridesForRider(riderId: string) {
    return this.state.rides.filter((r) => r.riderId === riderId).sort((a, b) => b.createdAt - a.createdAt);
  }

  ridesForDriver(driverId: string) {
    return this.state.rides.filter((r) => r.driver?.id === driverId).sort((a, b) => b.createdAt - a.createdAt);
  }

  activeRideForRider(riderId: string) {
    return this.state.rides.find((r) => r.riderId === riderId && isActive(r.status));
  }

  activeRideForDriver(driverId: string) {
    return this.state.rides.find((r) => r.driver?.id === driverId && isActive(r.status));
  }

  resetDemoData() {
    this.storage.removeItem(STORAGE_KEY);
    this.state = EMPTY;
    this.emit();
  }
}
