import { isApiMode } from './dataSource';
import { clearDemoSession, restoreDemoSession } from './demo/demoSession';

// Firebase is loaded on demand so the demo never downloads or contacts it.
const loadFirebaseSession = () => import('./http/firebaseSession');

export function watchSession() {
  if (!isApiMode) {
    restoreDemoSession();
    return;
  }
  let isActive = true;
  let stopWatching = () => {};
  void loadFirebaseSession().then(({ watchFirebaseSession }) => {
    if (isActive) stopWatching = watchFirebaseSession();
  });
  return () => {
    isActive = false;
    stopWatching();
  };
}

export async function verifySession() {
  await (await loadFirebaseSession()).verifyFirebaseSession();
}

export async function signIn(email: string, password: string) {
  await (await loadFirebaseSession()).signInWithFirebase(email, password);
}

export async function clearUserSession() {
  if (!isApiMode) {
    clearDemoSession();
    return;
  }
  await (await import('./http/httpClient')).clearFirebaseSession();
}
