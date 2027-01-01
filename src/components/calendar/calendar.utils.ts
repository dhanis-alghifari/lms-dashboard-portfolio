import type { CalendarDay, CalendarMonth } from './calendar.types.ts';

// Six weeks fit every month, so the calendar keeps its height when the month changes.
const DAYS_IN_GRID = 42;
const MONTH_KEY = /^([1-9]\d{3})-(0[1-9]|1[0-2])$/;

/** Reads "2026-08". Returns null for anything that is not a real month. */
export function parseMonthKey(text: string): CalendarMonth | null {
  const match = MONTH_KEY.exec(text);
  return match && { year: Number(match[1]), month: Number(match[2]) };
}

export function toMonthKey({ year, month }: CalendarMonth): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

/** Moves by whole months, so January 31 never skips February. */
export function shiftMonth({ year, month }: CalendarMonth, step: number): CalendarMonth {
  const monthIndex = year * 12 + (month - 1) + step;
  return { year: Math.floor(monthIndex / 12), month: (monthIndex % 12) + 1 };
}

export function isSupportedMonth(month: CalendarMonth): boolean {
  return MONTH_KEY.test(toMonthKey(month));
}

/**
 * Builds the six weeks around a month. UTC has no daylight saving changes, so adding one day
 * always lands on the next date. weekStartsOn is 0 for Sunday and 1 for Monday.
 */
export function getCalendarWeeks(
  { year, month }: CalendarMonth,
  weekStartsOn: 0 | 1
): CalendarDay[][] {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const daysBefore = (firstWeekday - weekStartsOn + 7) % 7;

  const days = Array.from({ length: DAYS_IN_GRID }, (_, index) => {
    const date = new Date(Date.UTC(year, month - 1, 1 - daysBefore + index));
    return {
      dateKey: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      isOutsideMonth: date.getUTCMonth() !== month - 1,
    };
  });

  return Array.from({ length: DAYS_IN_GRID / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
}

export function formatMonth({ year, month }: CalendarMonth, style: 'short' | 'long'): string {
  return new Intl.DateTimeFormat('en-US', {
    month: style,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1, 1));
}

/** "2026-08-03" becomes "August 3, 2026". */
export function formatDateKey(dateKey: string): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${dateKey}T00:00:00Z`)
  );
}
