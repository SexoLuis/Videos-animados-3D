import { useEffect, useState, useSyncExternalStore } from 'react';
import { LocalDemoRideService, ServiceError } from '../services/rideService';

function browserStorage() {
  try {
    const k = '__fareplay_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return window.localStorage;
  } catch {
    // Private mode / blocked storage: fall back to memory so the app still runs.
    const m = new Map<string, string>();
    return {
      getItem: (key: string) => m.get(key) ?? null,
      setItem: (key: string, v: string) => void m.set(key, v),
      removeItem: (key: string) => void m.delete(key),
    };
  }
}

export const service = new LocalDemoRideService(browserStorage());

if (typeof window !== 'undefined') {
  // Real-time sync between tabs (rider tab <-> driver tab).
  window.addEventListener('storage', () => service.sync());
  // Drive the simulated demo driver from any open tab.
  window.setInterval(() => service.tickSimulation(), 1000);
}

/** Re-renders whenever demo data changes (in this tab or another). */
export function useDb() {
  return useSyncExternalStore(service.subscribe, service.getSnapshot, service.getSnapshot);
}

/** Current time, refreshed on an interval (for timers and animations). */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function errorMessage(e: unknown) {
  if (e instanceof ServiceError) return e.message;
  console.error(e);
  return 'Something went wrong. Please try again.';
}
