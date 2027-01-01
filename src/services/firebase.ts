import { parseApiOrigin } from '@/utils/apiOrigin';
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserSessionPersistence } from 'firebase/auth';

const options = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const apiOrigin = parseApiOrigin(import.meta.env.VITE_API_BASE_URL);
const configured =
  apiOrigin &&
  [options.apiKey, options.authDomain, options.projectId, options.appId].every((value) =>
    value?.trim()
  );
export const auth = configured
  ? initializeAuth(initializeApp(options), { persistence: browserSessionPersistence })
  : null;
