import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createLiveSession,
  fetchLiveSessions,
  fetchLiveSessionsBetween,
} from '@/services/liveSessions.http';
import type { LiveSessionFilterParams } from '@/types/liveSession.types';

// The list and the calendar share one key, so creating a session refreshes both.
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

export function useCreateLiveSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLiveSession,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: LIVE_SESSION_KEY }),
  });
}
