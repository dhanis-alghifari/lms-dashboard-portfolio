import { useLoginStore, type LoginUser } from '@/store/useLoginStore';
import { ApiError } from './apiError';
import { isApiMode } from './dataSource';
import {
  changeDemoPassword,
  closeDemoSession,
  getDemoUser,
  openDemoSession,
} from './demo/demoSession';
import { isApiConfigured } from './http/apiConfig';
import { queryClient } from './queryClient';

const loadFirebaseSession = () => import('./http/firebaseSession');

type ChangePassword = (currentPassword: string, newPassword: string) => Promise<void>;

export function watchSession() {
  if (!isApiMode || !isApiConfigured) {
    useLoginStore.getState().setAuth(isApiMode ? null : getDemoUser());
    return;
  }

  const watcher = loadFirebaseSession().then((session) => session.watchFirebaseSession());
  return () => {
    watcher.then((stopWatching) => stopWatching());
  };
}

export async function signIn(email: string, password: string): Promise<LoginUser> {
  if (!isApiMode) return openDemoSession();

  const { signInWithFirebase } = await loadFirebaseSession();
  return signInWithFirebase(email, password);
}

export const changePassword: ChangePassword = async () => {
  if (isApiMode) throw new ApiError(405);
  await changeDemoPassword();
};

export async function clearUserSession() {
  try {
    if (isApiMode) {
      const { signOutFromFirebase } = await loadFirebaseSession();
      await signOutFromFirebase();
    } else {
      closeDemoSession();
    }
  } finally {
    queryClient.clear();
    useLoginStore.getState().setLogout();
  }
}
