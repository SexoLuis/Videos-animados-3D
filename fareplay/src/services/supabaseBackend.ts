/**
 * SUPABASE backend: real accounts (Supabase Auth), Postgres database and
 * realtime updates. Every write goes through server functions defined in
 * supabase/migrations, which recompute prices and enforce the ride state
 * machine and access rules — the client is never trusted for money or status.
 */
import { createClient, type RealtimeChannel, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { estimateRoute } from '../lib/geo';
import type { Place } from '../lib/places';
import { quoteFare } from '../lib/pricing';
import { isActive } from '../lib/rideStatus';
import type { BackendSnapshot, RideBackend, SignUpResult } from './backend';
import { ServiceError } from './rideService';
import type { Ride, RideStatus, Role, User, Vehicle } from './types';

interface RideRow {
  id: string; rider_id: string; rider_name: string; pickup: Place; dropoff: Place;
  distance_mi: number | string; duration_min: number;
  driver_fare: number | string; platform_fee: number | string; taxes_and_fees: number | string;
  tip: number | string; total: number | string;
  status: RideStatus; status_at: string; history: { status: RideStatus; at: number }[]; created_at: string;
  driver_id: string | null; driver: Ride['driver'] | null; declined_by: string[];
  wants_simulated_driver: boolean; cancelled_by: Role | null; payment: Ride['payment'] | null;
}

const num = (v: number | string) => Number(v);

export function rowToRide(r: RideRow): Ride {
  return {
    id: r.id,
    riderId: r.rider_id,
    riderName: r.rider_name,
    pickup: r.pickup,
    dropoff: r.dropoff,
    distanceMi: num(r.distance_mi),
    durationMin: r.duration_min,
    quote: {
      driverFare: num(r.driver_fare), platformFee: num(r.platform_fee), taxesAndFees: num(r.taxes_and_fees),
      tip: num(r.tip), total: num(r.total),
    },
    status: r.status,
    statusAt: Date.parse(r.status_at),
    history: r.history ?? [],
    createdAt: Date.parse(r.created_at),
    driver: r.driver ?? undefined,
    declinedBy: r.declined_by ?? [],
    wantsSimulatedDriver: r.wants_simulated_driver,
    cancelledBy: r.cancelled_by ?? undefined,
    payment: r.payment ?? undefined,
  };
}

function friendly(e: unknown): never {
  const msg = (e as { message?: string })?.message ?? '';
  if (/Invalid login credentials/i.test(msg)) throw new ServiceError('Wrong email or password.');
  if (/already registered/i.test(msg)) throw new ServiceError('That email already has an account. Sign in instead.');
  if (/Email not confirmed/i.test(msg)) throw new ServiceError('Please confirm your email first (check your inbox).');
  if (/Password should be/i.test(msg)) throw new ServiceError('Password must be at least 6 characters.');
  if (/rate limit/i.test(msg)) throw new ServiceError('Too many attempts. Please wait a minute and try again.');
  if (/Failed to fetch|NetworkError/i.test(msg)) throw new ServiceError('No connection. Check your internet and try again.');
  // Messages raised by our SQL functions are written for users.
  if (msg && msg.length < 120 && !/violates|syntax|function|relation|column/i.test(msg)) throw new ServiceError(msg);
  console.error(e);
  throw new ServiceError('Something went wrong. Please try again.');
}

export class SupabaseBackend implements RideBackend {
  readonly mode = 'supabase' as const;
  private sb: SupabaseClient;
  private state: BackendSnapshot = { version: 1, users: [], rides: [], ready: false, userId: null };
  private listeners = new Set<() => void>();
  private channel: RealtimeChannel | null = null;
  private poll: number | undefined;
  private refreshing: Promise<void> | null = null;
  private lastSimTick = 0;
  /** User id the realtime/poll setup currently belongs to (undefined = never set up). */
  private sessionUser: string | null | undefined = undefined;
  private sessionChain: Promise<void> = Promise.resolve();

  constructor(url: string, anonKey: string) {
    this.sb = createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
    this.sb.auth.getSession().then(({ data }) => this.onSession(data.session));
    // Supabase recommends not awaiting other Supabase calls inside this callback.
    this.sb.auth.onAuthStateChange((_evt, session) => {
      window.setTimeout(() => void this.onSession(session), 0);
    });
  }

  // ---------- store plumbing ----------
  private set(patch: Partial<BackendSnapshot>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }
  subscribe = (l: () => void) => { this.listeners.add(l); return () => { this.listeners.delete(l); }; };
  getSnapshot = () => this.state;

  /** Session changes are applied one at a time; duplicates for the same user are ignored. */
  private onSession(session: Session | null) {
    this.sessionChain = this.sessionChain.then(() => this.applySession(session)).catch((e) => console.error(e));
    return this.sessionChain;
  }

  private async applySession(session: Session | null) {
    const uid = session?.user.id ?? null;
    if (uid === this.sessionUser) return;
    this.sessionUser = uid;
    if (this.channel) await this.sb.removeChannel(this.channel);
    this.channel = null;
    window.clearInterval(this.poll);
    if (!session) {
      this.set({ ready: true, userId: null, users: [], rides: [] });
      return;
    }
    this.set({ userId: session.user.id });
    try {
      await this.ensureProfile(session);
      await this.refresh();
    } catch (e) {
      console.error(e);
    }
    this.set({ ready: true });
    this.channel = this.sb
      .channel(`fareplay-${session.user.id}-${Date.now()}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rides' }, () => void this.refresh())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'driver_profiles' }, () => void this.refresh())
      .subscribe();
    // Fallback: realtime can't notify about rows that stop being visible (e.g. a
    // request another driver accepted), so refresh periodically too.
    this.poll = window.setInterval(() => void this.refresh(), 4000);
  }

  private async ensureProfile(session: Session) {
    const { data } = await this.sb.from('profiles').select('id').eq('id', session.user.id).maybeSingle();
    if (data) return;
    const meta = session.user.user_metadata as { name?: string; role?: Role };
    if (!meta.name || !meta.role) return;
    const { error } = await this.sb.rpc('create_profile', { p_name: meta.name, p_role: meta.role });
    if (error) console.error(error);
  }

  /** Reload the signed-in user's profile and visible rides. */
  refresh(): Promise<void> {
    if (this.refreshing) return this.refreshing;
    this.refreshing = (async () => {
      const uid = this.state.userId;
      if (!uid) return;
      const [p, d, r] = await Promise.all([
        this.sb.from('profiles').select('*').eq('id', uid).maybeSingle(),
        this.sb.from('driver_profiles').select('*').eq('user_id', uid).maybeSingle(),
        this.sb.from('rides').select('*').order('created_at', { ascending: false }).limit(200),
      ]);
      if (p.error || d.error || r.error) throw p.error ?? d.error ?? r.error;
      const users: User[] = [];
      if (p.data) {
        users.push({
          id: p.data.id, name: p.data.name, email: p.data.email, role: p.data.role,
          createdAt: Date.parse(p.data.created_at),
          driver: d.data ? {
            vehicle: { make: d.data.make, model: d.data.model, color: d.data.color, plate: d.data.plate },
            verification: 'pending_integration', online: d.data.online, location: { lat: d.data.lat, lng: d.data.lng },
          } : undefined,
        });
      }
      if (uid === this.state.userId) this.set({ users, rides: (r.data as RideRow[]).map(rowToRide) });
    })().finally(() => { this.refreshing = null; });
    return this.refreshing;
  }

  private async rpc(fn: string, args: Record<string, unknown> = {}) {
    const { data, error } = await this.sb.rpc(fn, args);
    if (error) friendly(error);
    await this.refresh().catch(() => {});
    return data;
  }

  // ---------- auth ----------
  currentUser() { return this.state.users.find((u) => u.id === this.state.userId); }
  localAccounts() { return []; }
  async signInAs() { /* demo only */ }

  async signUp(input: { name: string; email: string; password: string; role: Role }): Promise<SignUpResult> {
    const name = input.name.replace(/\s+/g, ' ').trim();
    if (name.length < 2) throw new ServiceError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new ServiceError('Please enter a valid email.');
    if (input.password.length < 8) throw new ServiceError('Password must be at least 8 characters.');
    const { data, error } = await this.sb.auth.signUp({
      email: input.email.trim().toLowerCase(),
      password: input.password,
      options: { data: { name, role: input.role }, emailRedirectTo: window.location.origin },
    });
    if (error) friendly(error);
    if (!data.session) return { needsEmailConfirmation: true };
    await this.onSession(data.session);
    return { needsEmailConfirmation: false };
  }

  async signIn(input: { email: string; password: string }) {
    const { data, error } = await this.sb.auth.signInWithPassword({ email: input.email.trim().toLowerCase(), password: input.password });
    if (error) friendly(error);
    await this.onSession(data.session);
    if (!this.currentUser()) throw new ServiceError('Account profile not found.');
  }

  async signOut() {
    await this.sb.auth.signOut();
    await this.onSession(null);
  }

  // ---------- driver ----------
  async completeDriverOnboarding(v: Vehicle) {
    await this.rpc('complete_driver_onboarding', { p_make: v.make, p_model: v.model, p_color: v.color, p_plate: v.plate });
  }
  async setDriverOnline(online: boolean) { await this.rpc('set_driver_online', { p_online: online }); }

  // ---------- rides ----------
  /** Shown before requesting; the server recomputes the same price (parity-tested). */
  quote(pickup: Place, dropoff: Place) {
    if (pickup.id === dropoff.id) throw new ServiceError('Pickup and destination must be different.');
    const route = estimateRoute(pickup, dropoff);
    return { distanceMi: route.distanceMi, durationMin: route.durationMin, quote: quoteFare(route.distanceMi, route.durationMin) };
  }
  async requestRide(pickup: Place, dropoff: Place) {
    return (await this.rpc('request_ride', { p_pickup: pickup.id, p_dropoff: dropoff.id })) as string;
  }
  async acceptRide(id: string) { await this.rpc('accept_ride', { p_ride: id }); }
  async declineRide(id: string) { await this.rpc('decline_ride', { p_ride: id }); }
  async advanceRide(id: string) { await this.rpc('advance_ride', { p_ride: id }); }
  async cancelRide(id: string) { await this.rpc('cancel_ride', { p_ride: id }); }
  async setTip(id: string, tip: number) { await this.rpc('set_tip', { p_ride: id, p_tip: tip }); }
  async useSimulatedDriver(id: string) { await this.rpc('use_simulated_driver', { p_ride: id }); }

  tickSimulation() {
    const r = this.myActiveRide();
    const now = Date.now();
    if (!r?.wantsSimulatedDriver || now - this.lastSimTick < 1000) return;
    this.lastSimTick = now;
    void this.sb.rpc('sim_tick', { p_ride: r.id }).then(({ error }) => (error ? console.error(error) : this.refresh()));
  }

  // ---------- queries ----------
  getRide(id: string | undefined) { return this.state.rides.find((r) => r.id === id); }
  openRequests() {
    const u = this.currentUser();
    if (!u?.driver?.online) return [];
    return this.state.rides.filter((r) => r.status === 'requested' && r.riderId !== u.id && !r.declinedBy.includes(u.id));
  }
  myRides() {
    const u = this.currentUser();
    if (!u) return [];
    return this.state.rides.filter((r) => (u.role === 'driver' ? r.driver?.id === u.id : r.riderId === u.id));
  }
  myActiveRide() { return this.myRides().find((r) => isActive(r.status)); }

  async resetDemoData() { await this.signOut(); }
}
