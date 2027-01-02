import { z } from 'zod';
import type { ApiClient } from '../api';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { clearUserSession } from '../session';
import { apiOrigin } from './apiConfig';
import { auth } from './firebase';

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

const BASE_URL = import.meta.env.DEV ? '' : apiOrigin;
const REQUEST_TIMEOUT_MS = 20000;

const errorBodySchema = z.object({ errors: z.record(z.string(), z.array(z.string())) });

async function readFieldErrors(response: Response) {
  if (response.status !== 400 && response.status !== 422) return {};
  const body = errorBodySchema.safeParse(await response.json().catch(() => null));
  return body.success ? body.data.errors : {};
}

async function sendRequest(endpoint: string, method: HttpMethod, body?: string) {
  await auth.authStateReady();

  const token = await auth.currentUser?.getIdToken();
  const headers = new Headers();
  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    return await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers,
      body,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(0);
  }
}

async function request(endpoint: string, method: HttpMethod, body?: string) {
  const response = await sendRequest(endpoint, method, body);

  if (response.status === 401) {
    await clearUserSession();
    throw new ApiError(401);
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readFieldErrors(response));
  }

  return response;
}

async function requestInvitationChange(endpoint: string, method: HttpMethod, body?: string) {
  if (!endpoint.startsWith(API_ENDPOINTS.STUDENT_INVITATIONS)) throw new ApiError(405);
  await request(endpoint, method, body);
}

export const httpClient: ApiClient = {
  get: async (endpoint) => {
    const response = await request(endpoint, 'GET');
    return response.json();
  },
  post: (endpoint, body) => requestInvitationChange(endpoint, 'POST', body),
  patch: (endpoint, body) => requestInvitationChange(endpoint, 'PATCH', body),
  delete: (endpoint) => requestInvitationChange(endpoint, 'DELETE'),
};
