/**
 * RideBackend — the single data API the UI talks to.
 * Two implementations:
 *   - LocalDemoBackend: everything in this browser (no setup, demo only).
 *   - SupabaseBackend: real accounts, Postgres database and realtime updates.
 * The app uses Supabase when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.
 */
import type { Place } from '../lib/places';
import type { FareQuote } from '../lib/pricing';
import type { DbState, Ride, Role, User, Vehicle } from './types';

export interface BackendSnapshot extends DbState {
  /** False until the backend has loaded the session. */
  ready: boolean;
  userId: string | null;
}

export interface TripQuote {
  distanceMi: number;
  durationMin: number;
  quote: FareQuote;
}

export interface SignUpResult {
  /** True when the account exists but the email must be confirmed first. */
  needsEmailConfirmation: boolean;
}

export interface RideBackend {
  readonly mode: 'demo' | 'supabase';
  subscribe(listener: () => void): () => void;
  getSnapshot(): BackendSnapshot;
  currentUser(): User | undefined;

  // auth
  /** Demo only: accounts stored on this device. */
  localAccounts(): User[];
  /** Demo only: switch to a local account. */
  signInAs(userId: string): Promise<void>;
  signUp(input: { name: string; email: string; password: string; role: Role }): Promise<SignUpResult>;
  signIn(input: { email: string; password: string }): Promise<void>;
  signOut(): Promise<void>;

  // driver
  completeDriverOnboarding(vehicle: Vehicle): Promise<void>;
  setDriverOnline(online: boolean): Promise<void>;

  // rides
  quote(pickup: Place, dropoff: Place): TripQuote;
  requestRide(pickup: Place, dropoff: Place): Promise<string>;
  acceptRide(rideId: string): Promise<void>;
  declineRide(rideId: string): Promise<void>;
  advanceRide(rideId: string): Promise<void>;
  cancelRide(rideId: string): Promise<void>;
  setTip(rideId: string, tip: number): Promise<void>;
  useSimulatedDriver(rideId: string): Promise<void>;
  tickSimulation(): void;

  // queries (from the local snapshot)
  getRide(id: string | undefined): Ride | undefined;
  openRequests(): Ride[];
  myRides(): Ride[];
  myActiveRide(): Ride | undefined;

  resetDemoData(): Promise<void>;
}
