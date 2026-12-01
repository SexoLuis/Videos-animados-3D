import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO_PLACES } from '../lib/places';
import { LocalDemoRideService, SIM_TIMINGS, type KeyValueStorage } from './rideService';

class MemStorage implements KeyValueStorage {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}

const [A, B] = [DEMO_PLACES[0]!, DEMO_PLACES[5]!];
const vehicle = { make: 'Honda', model: 'Civic', color: 'Blue', plate: 'abc123' };

describe('LocalDemoRideService', () => {
  let now = 1_000_000;
  let storage: MemStorage;
  let svc: LocalDemoRideService;

  beforeEach(() => {
    now = 1_000_000;
    storage = new MemStorage();
    svc = new LocalDemoRideService(storage, () => now);
  });

  function driver() {
    const d = svc.createUser({ name: 'Dana Driver', email: 'dana@example.com', role: 'driver' });
    svc.completeDriverOnboarding(d.id, vehicle);
    svc.setDriverOnline(d.id, true);
    return d;
  }

  it('validates sign-up input', () => {
    expect(() => svc.createUser({ name: 'A', email: 'a@b.co', role: 'rider' })).toThrow();
    expect(() => svc.createUser({ name: 'Ann', email: 'nope', role: 'rider' })).toThrow();
  });

  it('runs the full ride lifecycle between rider and driver', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const d = driver();
    const ride = svc.requestRide(rider.id, A, B);
    expect(ride.quote.platformFee).toBe(1);
    expect(svc.openRequestsFor(d.id).map((r) => r.id)).toEqual([ride.id]);

    svc.acceptRide(ride.id, d.id);
    expect(svc.getRide(ride.id)?.driver?.vehicle.plate).toBe('ABC123');
    for (const s of ['driver_en_route', 'picked_up', 'in_progress', 'completed']) {
      expect(svc.advanceRide(ride.id, d.id).status).toBe(s);
    }
    const done = svc.getRide(ride.id)!;
    expect(done.payment?.status).toBe('demo_not_charged');
    expect(done.history.map((h) => h.status)).toEqual([
      'requested', 'accepted', 'driver_en_route', 'picked_up', 'in_progress', 'completed',
    ]);

    svc.setTip(ride.id, rider.id, 3);
    const tipped = svc.getRide(ride.id)!;
    expect(tipped.quote.tip).toBe(3);
    expect(tipped.quote.total).toBeCloseTo(tipped.quote.driverFare + 1 + 3);
  });

  it('prevents double acceptance and duplicate active rides', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const d1 = driver();
    const d2 = svc.createUser({ name: 'Second Driver', email: 'two@example.com', role: 'driver' });
    svc.completeDriverOnboarding(d2.id, vehicle);
    svc.setDriverOnline(d2.id, true);
    const ride = svc.requestRide(rider.id, A, B);
    expect(() => svc.requestRide(rider.id, A, B)).toThrow(/active ride/);
    svc.acceptRide(ride.id, d1.id);
    expect(() => svc.acceptRide(ride.id, d2.id)).toThrow(/no longer available/);
  });

  it('offline drivers cannot accept; declined requests disappear', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const d = driver();
    const ride = svc.requestRide(rider.id, A, B);
    svc.declineRide(ride.id, d.id);
    expect(svc.openRequestsFor(d.id)).toHaveLength(0);
    svc.setDriverOnline(d.id, false);
    expect(() => svc.acceptRide(ride.id, d.id)).toThrow(/online/);
  });

  it('only allows the rider to cancel before pickup', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const d = driver();
    const ride = svc.requestRide(rider.id, A, B);
    svc.acceptRide(ride.id, d.id);
    svc.advanceRide(ride.id, d.id);
    svc.advanceRide(ride.id, d.id); // picked_up
    expect(() => svc.cancelRide(ride.id, 'rider', rider.id)).toThrow();
  });

  it('simulated demo driver advances the ride over time', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const ride = svc.requestRide(rider.id, A, B);
    svc.useSimulatedDriver(ride.id, rider.id);
    const order = ['accepted', 'driver_en_route', 'picked_up', 'in_progress', 'completed'];
    for (const s of order) {
      now += 60_000;
      svc.tickSimulation();
      expect(svc.getRide(ride.id)!.status).toBe(s);
    }
    expect(svc.getRide(ride.id)!.driver?.simulated).toBe(true);
    expect(Object.keys(SIM_TIMINGS)).toContain('requested');
  });

  it('persists across service instances (another tab)', () => {
    const rider = svc.createUser({ name: 'Riley Rider', email: 'riley@example.com', role: 'rider' });
    const other = new LocalDemoRideService(storage, () => now);
    expect(other.getUser(rider.id)?.name).toBe('Riley Rider');
  });
});
