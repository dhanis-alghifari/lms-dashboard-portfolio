import { onAuthStateChanged } from 'firebase/auth';
import { z } from 'zod';
import { useLoginStore } from '@/store/useLoginStore';
import { ApiError, fetchCurrentAdmin, queryClient } from './api';
import { auth } from './firebase';

const profile = z.object({ data: z.object({ id: z.string().min(1), email: z.email() }) });
let revision = 0;
export async function verifySession() {
  const attempt = ++revision;
  const user = auth?.currentUser;
  queryClient.clear();
  if (!user) {
    useLoginStore.setState({ status: 'guest', user: null });
    return;
  }
  useLoginStore.setState({ status: 'checking', user: null, message: '' });
  try {
    const { data } = profile.parse(await fetchCurrentAdmin(user));
    if (attempt === revision && auth?.currentUser === user)
      useLoginStore.setState({ status: 'authenticated', user: data });
  } catch (error) {
    if (attempt !== revision || auth?.currentUser !== user) return;
    const denied = error instanceof ApiError && error.statusCode === 403;
    useLoginStore.setState({
      status: denied ? 'denied' : 'failed',
      message: denied
        ? 'Admin access is required.'
        : 'Could not verify admin access. Check your connection and try again.',
    });
  }
}

export function watchSession() {
  if (!auth) {
    void verifySession();
    return;
  }
  const unsubscribe = onAuthStateChanged(auth, () => {
    void verifySession();
  });
  return () => {
    revision++;
    unsubscribe();
  };
}
