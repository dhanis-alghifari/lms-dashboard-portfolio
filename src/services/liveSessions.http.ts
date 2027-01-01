import * as z from 'zod';
import type {
  LiveSession,
  LiveSessionFilterParams,
  NewLiveSession,
} from '@/types/liveSession.types';
import { createQueryParams } from '@/utils/queryParams';
import { api } from './api';
import { API_ENDPOINTS } from './apiEndpoints';
import { apiIdSchema, buildApiBody } from './apiId';

const getSessionPath = (id: string) => `${API_ENDPOINTS.LIVE_SESSIONS}/${apiIdSchema.parse(id)}`;

const apiLiveSessionListResponseSchema = z.object({
  data: z.array(
    z.object({
      id: apiIdSchema,
      organizationId: apiIdSchema,
      title: z.string(),
      description: z.string(),
      startAt: z.string(),
      endAt: z.string(),
      // Omitted without a meeting. An unsafe link is dropped instead of failing the whole list.
      zoomJoinUrl: z
        .url({ protocol: /^https$/ })
        .nullish()
        .catch(null),
    })
  ),
  meta: z.object({ total: z.number().nonnegative() }),
});

export async function fetchLiveSessions(filters: LiveSessionFilterParams) {
  const response = await api.get(`${API_ENDPOINTS.LIVE_SESSIONS}?${createQueryParams(filters)}`);
  const { data, meta } = apiLiveSessionListResponseSchema.parse(response);
  const items: LiveSession[] = data.map(({ zoomJoinUrl, ...session }) => ({
    ...session,
    joinUrl: zoomJoinUrl ?? null,
  }));
  return { items, total: meta.total };
}

/** Collects every session in a date range, because a calendar has no pages. */
export async function fetchLiveSessionsBetween(
  organizationId: string,
  startAtFrom: string,
  startAtTo: string
) {
  const sessions: LiveSession[] = [];
  while (true) {
    const { items, total } = await fetchLiveSessions({
      organizationId,
      startAtFrom,
      startAtTo,
      offset: sessions.length,
      limit: 100,
    });
    sessions.push(...items);
    if (!items.length || sessions.length >= total) return sessions;
  }
}

// On the real API this also creates a Zoom meeting.
export function createLiveSession({ organizationId, ...session }: NewLiveSession) {
  return api.post(API_ENDPOINTS.LIVE_SESSIONS, buildApiBody({ ...session }, { organizationId }));
}

// The API changes its own record only. An existing Zoom meeting keeps its original time.
export function updateLiveSession(id: string, { organizationId, ...session }: NewLiveSession) {
  return api.patch(getSessionPath(id), buildApiBody({ ...session }, { organizationId }));
}

// On the real API this also deletes the Zoom meeting.
export function deleteLiveSession(id: string) {
  return api.delete(getSessionPath(id));
}
