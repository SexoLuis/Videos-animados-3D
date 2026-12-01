import { useDb, service } from './service';

/** The signed-in user (from the active backend). */
export function useSession() {
  const snap = useDb();
  return { user: service.currentUser(), ready: snap.ready };
}

/** For screens wrapped in <Require>, where a user is guaranteed. */
export function useUser() {
  const { user } = useSession();
  if (!user) throw new Error('No signed-in user');
  return user;
}
