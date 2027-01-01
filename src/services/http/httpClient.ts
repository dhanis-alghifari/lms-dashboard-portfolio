import { signOut, type User } from 'firebase/auth';
import { z } from 'zod';
import { useLoginStore } from '@/store/useLoginStore';
import type { ApiClient } from '../api';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { queryClient } from '../queryClient';
import { apiOrigin } from './apiConfig';
import { auth } from './firebase';

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';

const errorBodySchema = z.object({ errors: z.record(z.string(), z.array(z.string())) });

export async function clearFirebaseSession(message = '') {
  useLoginStore.setState({ status: 'guest', user: null, message });
  queryClient.clear();
  if (auth) await signOut(auth);
}

async function readFieldErrors(response: Response) {
  if (response.status !== 400 && response.status !== 422) return {};
  const body = errorBodySchema.safeParse(await response.json().catch(() => null));
  return body.success ? body.data.errors : {};
}

async function request(user: User, path: string, method: Method, body?: string): Promise<unknown> {
  try {
    const token = await user.getIdToken();
    if (!apiOrigin || auth?.currentUser !== user) throw new ApiError(401);
    const response = await fetch((import.meta.env.DEV ? '' : apiOrigin) + path, {
      method,
      body,
      headers: {
        Authorization: 'Bearer ' + token,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      cache: 'no-store',
      redirect: 'error',
      credentials: 'omit',
      signal: AbortSignal.timeout(20000),
    });
    if (auth.currentUser !== user) throw new ApiError(401);
    if (!response.ok) throw new ApiError(response.status, await readFieldErrors(response));
    // Writes return nothing so a signed onboarding URL from an invitation is never retained.
    if (method === 'GET') return (await response.json()) as unknown;
  } catch (error) {
    const failure = error instanceof ApiError ? error : new ApiError(0);
    if (failure.statusCode === 401 && auth?.currentUser === user)
      await clearFirebaseSession(failure.message);
    throw failure;
  }
}

export function fetchCurrentAdmin(user: User) {
  return request(user, '/v1/admins/current', 'GET');
}

function currentAdmin() {
  if (!auth?.currentUser || !useLoginStore.getState().user) throw new ApiError(401);
  return auth.currentUser;
}

// Invitations are the only writes verified against the real API. Everything else stays read-only
// because it would change live data, and a new live session also creates a Zoom meeting.
function write(path: string, method: Method, body?: string) {
  if (!path.startsWith(API_ENDPOINTS.STUDENT_INVITATIONS)) throw new ApiError(405);
  return request(currentAdmin(), path, method, body);
}

export const httpClient: ApiClient = {
  get: (path) => request(currentAdmin(), path, 'GET'),
  post: async (path, body) => void (await write(path, 'POST', body)),
  patch: async (path, body) => void (await write(path, 'PATCH', body)),
  delete: async (path) => void (await write(path, 'DELETE')),
};
