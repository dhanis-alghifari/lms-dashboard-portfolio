import { QueryClient } from '@tanstack/react-query';
import { signOut, type User } from 'firebase/auth';
import { useLoginStore } from '@/store/useLoginStore';
import { auth, apiOrigin } from './firebase';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, networkMode: 'always' },
    mutations: { retry: false, networkMode: 'always' },
  },
});

const messages: Record<number, string> = {
  400: 'Check the submitted details and try again.',
  401: 'Session expired. Please sign in again.',
  403: 'This account does not have permission for this action.',
  404: 'This record is no longer available.',
  409: 'The record has changed or already exists. Refresh the list and try again.',
};
export class ApiError extends Error {
  readonly statusCode: number;
  constructor(statusCode: number) {
    super(messages[statusCode] ?? 'Request failed. Check your connection and try again.');
    this.statusCode = statusCode;
  }
}

export async function clearUserSession(message = '') {
  useLoginStore.setState({ status: 'guest', user: null, message });
  queryClient.clear();
  if (auth) await signOut(auth);
}

async function request(user: User, path: string, method: 'GET' | 'POST', body?: string) {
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
    if (!response.ok) throw new ApiError(response.status);
    // Never retain the signed onboarding URL from an invitation response.
    if (method === 'GET') return (await response.json()) as unknown;
    if (response.status !== (body ? 201 : 204)) throw new ApiError(0);
  } catch (error) {
    const failure = error instanceof ApiError ? error : new ApiError(0);
    if (failure.statusCode === 401 && auth?.currentUser === user)
      await clearUserSession(failure.message);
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
export const api = {
  get: (path: string) => request(currentAdmin(), path, 'GET'),
  post: (path: string, body?: string) => request(currentAdmin(), path, 'POST', body),
};
