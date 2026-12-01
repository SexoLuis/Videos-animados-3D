import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../services/types';
import { service, useDb } from './service';

/**
 * DEMO session. The signed-in user id is kept per browser tab (sessionStorage)
 * so one tab can be the rider and another the driver. No passwords, no real
 * accounts — replaced by Supabase Auth in Stage 3.
 */
const KEY = 'fareplay.demo.session';

interface SessionCtx {
  user: User | undefined;
  signIn: (userId: string) => void;
  signOut: () => void;
}

const Ctx = createContext<SessionCtx | null>(null);

function readSession() {
  try {
    return window.sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  useDb();
  const [userId, setUserId] = useState<string | null>(readSession);
  const user = service.getUser(userId);

  const signIn = useCallback((id: string) => {
    try { window.sessionStorage.setItem(KEY, id); } catch { /* ignore */ }
    setUserId(id);
  }, []);
  const signOut = useCallback(() => {
    try { window.sessionStorage.removeItem(KEY); } catch { /* ignore */ }
    setUserId(null);
  }, []);

  const value = useMemo(() => ({ user, signIn, signOut }), [user, signIn, signOut]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSession outside SessionProvider');
  return c;
}

/** For screens that require a signed-in user of a role (guarded by RequireRole). */
export function useUser() {
  const { user } = useSession();
  if (!user) throw new Error('No signed-in user');
  return user;
}
