import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import type { CalendarMonth } from '@/components/calendar';
import { getCalendarWeeks, parseMonthKey, toMonthKey } from '@/components/calendar/calendar.utils';
import { useActiveCohort } from '@/hooks/useActiveCohort';
import { useGetLiveSessionsBetween } from '@/hooks/useLiveSessions';
import { fetchPublishedAssignments } from '@/services/assignments.http';
import type { Assignment } from '@/types/assignment.types';
import type { LiveSession } from '@/types/liveSession.types';
import { getWibRange, getWibToday, toWibDateKey } from '@/utils/wibDate';
import type { Activity } from '../types/activity.types';

const MONDAY = 1;

function toActivities(sessions: LiveSession[], assignments: Assignment[]): Activity[] {
  return [
    ...sessions.map(({ id, title, description, startAt, endAt, joinUrl }) => ({
      id,
      kind: 'liveSession' as const,
      title,
      description,
      at: startAt,
      session: { endAt, joinUrl },
    })),
    ...assignments.map(({ id, title, shortDescription, dueAt }) => ({
      id,
      kind: 'assignment' as const,
      title,
      description: shortDescription,
      at: dueAt,
    })),
  ];
}

function groupByDate(activities: Activity[]) {
  const activitiesByDate = new Map<string, Activity[]>();
  // The API starts with the newest item, while a day reads from morning to evening.
  const inOrder = [...activities].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  for (const activity of inOrder) {
    const dateKey = toWibDateKey(activity.at);
    activitiesByDate.set(dateKey, [...(activitiesByDate.get(dateKey) ?? []), activity]);
  }
  return activitiesByDate;
}

// The month and cohort live in the URL, so a link can open the calendar at the right place.
export function useSchedule() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [today] = useState(getWibToday);
  const monthKey = searchParams.get('month') ?? '';
  const month = parseMonthKey(monthKey) ?? parseMonthKey(today.slice(0, 7))!;
  const cohortsQuery = useActiveCohort(searchParams.get('cohort') ?? '');

  // The grid also shows days of the previous and next month, so those are loaded too.
  const days = getCalendarWeeks(month, MONDAY).flat();
  const { from, to } = getWibRange(days[0].dateKey, days[days.length - 1].dateKey);
  const sessionsQuery = useGetLiveSessionsBetween(cohortsQuery.cohortId, from, to);
  const assignmentsQuery = useQuery({
    queryKey: ['assignments', 'published', cohortsQuery.cohortId],
    queryFn: () => fetchPublishedAssignments(cohortsQuery.cohortId),
    enabled: cohortsQuery.cohortId !== '',
  });
  const activitiesByDate = useMemo(
    () => groupByDate(toActivities(sessionsQuery.data ?? [], assignmentsQuery.data ?? [])),
    [sessionsQuery.data, assignmentsQuery.data]
  );
  const queries = [cohortsQuery, sessionsQuery, assignmentsQuery];

  const setFilter = (name: 'month' | 'cohort', value: string) => {
    setSearchParams(
      (current) => {
        current.set(name, value);
        return current;
      },
      { replace: true }
    );
  };

  return {
    today,
    month,
    setMonth: (next: CalendarMonth) => setFilter('month', toMonthKey(next)),
    cohorts: cohortsQuery.cohorts,
    cohortId: cohortsQuery.cohortId,
    setCohort: (cohortId: string) => setFilter('cohort', cohortId),
    activitiesByDate,
    isLoading: queries.some((query) => query.isLoading),
    isError: queries.some((query) => query.isError),
    retry: () => {
      for (const query of queries) if (query.isError) void query.refetch();
    },
  };
}
