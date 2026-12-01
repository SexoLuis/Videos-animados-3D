import type { LatLng } from '../lib/geo';
import type { Place } from '../lib/places';
import type { FareQuote } from '../lib/pricing';

export type Role = 'rider' | 'driver';

export interface Vehicle {
  make: string;
  model: string;
  color: string;
  plate: string;
}

export interface DriverProfile {
  vehicle: Vehicle;
  /** Real verification (license, background check, insurance, inspection) is not integrated yet. */
  verification: 'pending_integration';
  online: boolean;
  location: LatLng;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: number;
  driver?: DriverProfile;
}

export type RideStatus =
  | 'requested'
  | 'accepted'
  | 'driver_en_route'
  | 'picked_up'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface RideDriverInfo {
  id: string;
  name: string;
  vehicle: Vehicle;
  /** Where the driver was when they accepted. */
  start: LatLng;
  /** True when this is the built-in simulated demo driver. */
  simulated: boolean;
}

export interface Ride {
  id: string;
  riderId: string;
  riderName: string;
  pickup: Place;
  dropoff: Place;
  distanceMi: number;
  durationMin: number;
  quote: FareQuote;
  status: RideStatus;
  statusAt: number;
  history: { status: RideStatus; at: number }[];
  createdAt: number;
  driver?: RideDriverInfo;
  declinedBy: string[];
  /** Rider asked the simulated demo driver to take this ride. */
  wantsSimulatedDriver: boolean;
  cancelledBy?: Role;
  /** Payments are NOT integrated: this only records the breakdown. */
  payment?: { status: 'demo_not_charged'; recordedAt: number };
}

export interface DbState {
  version: 1;
  users: User[];
  rides: Ride[];
}
