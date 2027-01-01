import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createLiveSession,
  deleteLiveSession,
  fetchLiveSessions,
  fetchLiveSessionsBetween,
  updateLiveSession,
} from '@/services/liveSessions.http';
import type {
  LiveSession,
  LiveSessionFilterParams,
  NewLiveSession,
} from '@/types/liveSession.types';

// The list and the calendar share one key, so a change to one session refreshes both.
const LIVE_SESSION_KEY = ['live-sessions'] as const;

export function useGetLiveSessions(filters: LiveSessionFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: [...LIVE_SESSION_KEY, 'list', filters],
    queryFn: () => fetchLiveSessions(filters),
    enabled: isEnabled && filters.organizationId !== '',
  });
}

export function useGetLiveSessionsBetween(organizationId: string, from: string, to: string) {
  return useQuery({
    queryKey: [...LIVE_SESSION_KEY, 'between', organizationId, from, to],
    queryFn: () => fetchLiveSessionsBetween(organizationId, from, to),
    enabled: organizationId !== '',
  });
}

function useRefreshLiveSessions() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: LIVE_SESSION_KEY });
}

export function useSaveLiveSession(session: LiveSession | null) {
  return useMutation({
    mutationFn: (values: NewLiveSession) =>
      session ? updateLiveSession(session.id, values) : createLiveSession(values),
    onSuccess: useRefreshLiveSessions(),
  });
}

export function useDeleteLiveSession() {
  return useMutation({ mutationFn: deleteLiveSession, onSuccess: useRefreshLiveSessions() });
}
