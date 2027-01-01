import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import type { CalendarMonth } from '@/components/calendar';
import { getCalendarWeeks, parseMonthKey, toMonthKey } from '@/components/calendar/calendar.utils';
import { useActiveCohort } from '@/hooks/useActiveCohort';
import { useGetLiveSessionsBetween } from '@/hooks/useLiveSessions';
import type { LiveSession } from '@/types/liveSession.types';
import { getWibRange, getWibToday, toWibDateKey } from '@/utils/wibDate';

const MONDAY = 1;

function groupByDate(sessions: LiveSession[]) {
  const sessionsByDate = new Map<string, LiveSession[]>();
  // The API starts with the newest session, while a day reads from morning to evening.
  const inOrder = [...sessions].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt));
  for (const session of inOrder) {
    const dateKey = toWibDateKey(session.startAt);
    sessionsByDate.set(dateKey, [...(sessionsByDate.get(dateKey) ?? []), session]);
  }
  return sessionsByDate;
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
  const sessionsByDate = useMemo(() => groupByDate(sessionsQuery.data ?? []), [sessionsQuery.data]);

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
    sessionsByDate,
    isLoading: cohortsQuery.isLoading || sessionsQuery.isLoading,
    isError: cohortsQuery.isError || sessionsQuery.isError,
    retry: () => {
      if (cohortsQuery.isError) void cohortsQuery.refetch();
      else void sessionsQuery.refetch();
    },
  };
}
