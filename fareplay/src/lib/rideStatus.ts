import type { RideStatus } from '../services/types';

export const ACTIVE_STATUSES: RideStatus[] = ['requested', 'accepted', 'driver_en_route', 'picked_up', 'in_progress'];

export const isActive = (s: RideStatus) => ACTIVE_STATUSES.includes(s);

/** Allowed driver-driven transitions. */
export const NEXT_STATUS: Partial<Record<RideStatus, RideStatus>> = {
  accepted: 'driver_en_route',
  driver_en_route: 'picked_up',
  picked_up: 'in_progress',
  in_progress: 'completed',
};

export const RIDER_CAN_CANCEL: RideStatus[] = ['requested', 'accepted', 'driver_en_route'];

export const STATUS_LABEL: Record<RideStatus, string> = {
  requested: 'Finding your driver',
  accepted: 'Driver accepted',
  driver_en_route: 'Driver on the way',
  picked_up: 'Picked up',
  in_progress: 'On the way to destination',
  completed: 'Ride completed',
  cancelled: 'Ride cancelled',
};

/** Label for the driver's next action button. */
export const DRIVER_ACTION_LABEL: Partial<Record<RideStatus, string>> = {
  accepted: 'Start driving to pickup',
  driver_en_route: 'Passenger picked up',
  picked_up: 'Start trip',
  in_progress: 'Complete trip',
};

/** Steps shown in the progress tracker (rider + driver). */
export const PROGRESS_STEPS: { status: RideStatus; label: string }[] = [
  { status: 'accepted', label: 'Accepted' },
  { status: 'driver_en_route', label: 'Driver en route' },
  { status: 'picked_up', label: 'Picked up' },
  { status: 'in_progress', label: 'In progress' },
  { status: 'completed', label: 'Completed' },
];

export function stepIndex(s: RideStatus) {
  return PROGRESS_STEPS.findIndex((p) => p.status === s);
}
