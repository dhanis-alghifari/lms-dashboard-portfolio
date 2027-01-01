import { FirebaseError } from 'firebase/app';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { z } from 'zod';
import { useLoginStore } from '@/store/useLoginStore';
import { ApiError } from '../apiError';
import { queryClient } from '../queryClient';
import { auth } from './firebase';
import { fetchCurrentAdmin } from './httpClient';

const profile = z.object({ data: z.object({ id: z.string().min(1), email: z.email() }) });
let revision = 0;

export async function verifyFirebaseSession() {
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

export function watchFirebaseSession() {
  if (!auth) {
    void verifyFirebaseSession();
    return () => {};
  }
  const unsubscribe = onAuthStateChanged(auth, () => {
    void verifyFirebaseSession();
  });
  return () => {
    revision++;
    unsubscribe();
  };
}

const INVALID_ACCOUNT_CODES = [
  'auth/invalid-credential',
  'auth/wrong-password',
  'auth/user-not-found',
  'auth/user-disabled',
  'auth/invalid-email',
];

function getSignInMessage(error: unknown) {
  const code = error instanceof FirebaseError ? error.code : '';
  if (INVALID_ACCOUNT_CODES.includes(code)) return 'Incorrect email or password.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please try again later.';
  if (code === 'auth/network-request-failed') return 'Check your connection and try again.';
  return 'Sign-in failed. Check your Firebase configuration or contact support.';
}

export async function signInWithFirebase(email: string, password: string) {
  if (!auth || useLoginStore.getState().status !== 'guest') return;
  useLoginStore.setState({ status: 'checking', message: '' });
  try {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  } catch (error) {
    useLoginStore.setState({ status: 'guest', message: getSignInMessage(error) });
  }
}
