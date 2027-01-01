import type { AttendanceMarks, StudentSession } from '../types/attendance.types.ts';

// KodingUp counts a student as present after 70% of the time the meeting actually ran.
// Whole percentages avoid rounding errors right at the limit.
const REQUIRED_PERCENT = 70;

/** Adds up the time in the meeting. Overlapping stretches, such as two devices, count once. */
export function getAttendedMs({ startAt, endAt, segments }: StudentSession): number {
  const windowEnd = Date.parse(endAt);
  let countedUntil = Date.parse(startAt);
  let attendedMs = 0;

  const inOrder = segments
    .map(({ joinedAt, leftAt }) => ({ from: Date.parse(joinedAt), to: Date.parse(leftAt) }))
    .sort((a, b) => a.from - b.from);
  for (const { from, to } of inOrder) {
    const start = Math.max(from, countedUntil);
    const end = Math.min(to, windowEnd);
    if (end > start) {
      attendedMs += end - start;
      countedUntil = end;
    }
  }
  return attendedMs;
}

export function isPresent(session: StudentSession): boolean {
  const durationMs = Date.parse(session.endAt) - Date.parse(session.startAt);
  return durationMs > 0 && getAttendedMs(session) * 100 >= durationMs * REQUIRED_PERCENT;
}

/** Optional sessions are neither attended nor missed, so they leave no mark. */
export function getMarksByDate(
  sessions: StudentSession[],
  toDateKey: (iso: string) => string
): Map<string, AttendanceMarks> {
  const marksByDate = new Map<string, AttendanceMarks>();
  for (const session of sessions) {
    if (!session.isRequired) continue;
    const dateKey = toDateKey(session.startAt);
    const marks = marksByDate.get(dateKey) ?? { attended: false, missed: false };
    marks[isPresent(session) ? 'attended' : 'missed'] = true;
    marksByDate.set(dateKey, marks);
  }
  return marksByDate;
}
