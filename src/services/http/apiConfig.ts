import { parseApiOrigin } from '@/utils/apiOrigin';

const env = import.meta.env;

export const apiOrigin = parseApiOrigin(env.VITE_API_BASE_URL);

const requiredFirebaseValues = [
  env.VITE_FIREBASE_API_KEY,
  env.VITE_FIREBASE_AUTH_DOMAIN,
  env.VITE_FIREBASE_PROJECT_ID,
  env.VITE_FIREBASE_APP_ID,
];

export const isApiConfigured =
  apiOrigin !== null && requiredFirebaseValues.every((value) => value?.trim());
