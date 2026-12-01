/**
 * LOCAL DEMO backend: wraps LocalDemoRideService (data in this browser's
 * localStorage, tabs synced in real time) and keeps the signed-in user per tab
 * in sessionStorage, so one tab can be the rider and another the driver.
 * No passwords, no real accounts.
 */
import { isActive } from '../lib/rideStatus';
import type { BackendSnapshot, RideBackend, SignUpResult } from './backend';
import { LocalDemoRideService, ServiceError, type KeyValueStorage } from './rideService';
import type { DbState, Role, Vehicle } from './types';
import type { Place } from '../lib/places';

const SESSION_KEY = 'fareplay.demo.session';

export class LocalDemoBackend implements RideBackend {
  readonly mode = 'demo' as const;
  readonly core: LocalDemoRideService;
  private userId: string | null;
  private snap: { core: DbState; userId: string | null; value: BackendSnapshot } | null = null;
  private listeners = new Set<() => void>();

  constructor(storage: KeyValueStorage, private session: KeyValueStorage) {
    this.core = new LocalDemoRideService(storage);
    this.userId = session.getItem(SESSION_KEY);
    this.core.subscribe(() => this.emit());
  }

  private emit() { this.listeners.forEach((l) => l()); }
  subscribe = (l: () => void) => { this.listeners.add(l); return () => { this.listeners.delete(l); }; };

  getSnapshot = (): BackendSnapshot => {
    const core = this.core.getSnapshot();
    if (!this.snap || this.snap.core !== core || this.snap.userId !== this.userId) {
      this.snap = { core, userId: this.userId, value: { ...core, ready: true, userId: this.userId } };
    }
    return this.snap.value;
  };

  sync() { this.core.sync(); }

  currentUser() { return this.core.getUser(this.userId); }
  private me() {
    const u = this.currentUser();
    if (!u) throw new ServiceError('Please sign in.');
    return u;
  }
  private setUser(id: string | null) {
    this.userId = id;
    try { id ? this.session.setItem(SESSION_KEY, id) : this.session.removeItem(SESSION_KEY); } catch { /* ignore */ }
    this.emit();
  }

  localAccounts() { return this.core.getSnapshot().users; }
  async signInAs(userId: string) { if (this.core.getUser(userId)) this.setUser(userId); }
  async signUp(input: { name: string; email: string; password: string; role: Role }): Promise<SignUpResult> {
    const u = this.core.createUser(input);
    this.setUser(u.id);
    return { needsEmailConfirmation: false };
  }
  async signIn(input: { email: string; password: string }) {
    const u = this.core.getSnapshot().users.find((x) => x.email === input.email.trim().toLowerCase());
    if (!u) throw new ServiceError('No demo account with that email on this device.');
    this.setUser(u.id);
  }
  async signOut() { this.setUser(null); }

  async completeDriverOnboarding(v: Vehicle) { this.core.completeDriverOnboarding(this.me().id, v); }
  async setDriverOnline(online: boolean) { this.core.setDriverOnline(this.me().id, online); }

  quote(pickup: Place, dropoff: Place) { return this.core.quote(pickup, dropoff); }
  async requestRide(pickup: Place, dropoff: Place) { return this.core.requestRide(this.me().id, pickup, dropoff).id; }
  async acceptRide(id: string) { this.core.acceptRide(id, this.me().id); }
  async declineRide(id: string) { this.core.declineRide(id, this.me().id); }
  async advanceRide(id: string) { this.core.advanceRide(id, this.me().id); }
  async cancelRide(id: string) { const u = this.me(); this.core.cancelRide(id, u.role, u.id); }
  async setTip(id: string, tip: number) { this.core.setTip(id, this.me().id, tip); }
  async useSimulatedDriver(id: string) { this.core.useSimulatedDriver(id, this.me().id); }
  tickSimulation() { this.core.tickSimulation(); }

  getRide(id: string | undefined) {
    const r = this.core.getRide(id);
    const u = this.currentUser();
    if (!r || !u) return undefined;
    const visible = r.riderId === u.id || r.driver?.id === u.id || (u.role === 'driver' && r.status === 'requested');
    return visible ? r : undefined;
  }
  openRequests() {
    const u = this.currentUser();
    return u?.driver?.online ? this.core.openRequestsFor(u.id) : [];
  }
  myRides() {
    const u = this.currentUser();
    if (!u) return [];
    return u.role === 'driver' ? this.core.ridesForDriver(u.id) : this.core.ridesForRider(u.id);
  }
  myActiveRide() { return this.myRides().find((r) => isActive(r.status)); }

  async resetDemoData() { this.core.resetDemoData(); this.setUser(null); }
}
