import { useEffect, useState, useSyncExternalStore } from 'react';
import type { RideBackend } from '../services/backend';
import { LocalDemoBackend } from '../services/localDemoBackend';
import { ServiceError, type KeyValueStorage } from '../services/rideService';
import { SupabaseBackend } from '../services/supabaseBackend';

function webStorage(kind: 'localStorage' | 'sessionStorage'): KeyValueStorage {
  try {
    const s = window[kind];
    s.setItem('__fareplay_probe__', '1');
    s.removeItem('__fareplay_probe__');
    return s;
  } catch {
    // Private mode / blocked storage: fall back to memory so the app still runs.
    const m = new Map<string, string>();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
  }
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function createBackend(): RideBackend {
  // The shareable single-file preview always runs in local demo mode.
  if (import.meta.env.VITE_TARGET !== 'artifact' && SUPABASE_URL && SUPABASE_KEY) return new SupabaseBackend(SUPABASE_URL, SUPABASE_KEY);
  const demo = new LocalDemoBackend(webStorage('localStorage'), webStorage('sessionStorage'));
  // Real-time sync between tabs (rider tab <-> driver tab).
  window.addEventListener('storage', () => demo.sync());
  return demo;
}

export const service: RideBackend = createBackend();

// Drive the simulated demo driver while the app is open.
window.setInterval(() => service.tickSimulation(), 1000);

/** Re-renders whenever data changes. */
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

/** Runs an async action with busy + error state. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function run<T>(fn: () => Promise<T>): Promise<T | undefined> {
    setBusy(true);
    setError('');
    try {
      return await fn();
    } catch (e) {
      setError(errorMessage(e));
      return undefined;
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, run, setError };
}

/** Two-tap confirmation for destructive buttons (no browser dialogs). */
export function useTapConfirm(timeoutMs = 4000) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const id = window.setTimeout(() => setArmed(false), timeoutMs);
    return () => window.clearTimeout(id);
  }, [armed, timeoutMs]);
  /** Returns true when the action should run (second tap). */
  function tap() {
    if (armed) {
      setArmed(false);
      return true;
    }
    setArmed(true);
    return false;
  }
  return { armed, tap };
}
