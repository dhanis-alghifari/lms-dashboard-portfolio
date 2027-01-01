import { useMemo, useState } from 'react';
import { VisuallyHidden } from 'radix-ui';
import { Calendar } from '@/components/calendar';
import { parseMonthKey } from '@/components/calendar/calendar.utils';
import { ErrorState } from '@/components/ErrorState';
import { getWibToday, toWibDateKey } from '@/utils/wibDate';
import { useGetStudentSessions } from '../hooks/useStudents';
import type { AttendanceMarks } from '../types/attendance.types';
import type { StudentListItem } from '../types/students.types';
import { getMarksByDate } from '../utils/studentAttendance';

interface StudentSessionCalendarProps {
  student: StudentListItem;
}

// A filled dot and an open ring stay different without relying on colour.
const ATTENDED_DOT = 'bg-success size-1.5 rounded-full';
const MISSED_DOT = 'border-missed size-1.5 rounded-full border-[1.5px]';

function DayMarks({ attended, missed }: AttendanceMarks) {
  return (
    <span className="flex h-1.5 items-center gap-1">
      {attended && (
        <span className={ATTENDED_DOT}>
          <VisuallyHidden.Root>Attended</VisuallyHidden.Root>
        </span>
      )}
      {missed && (
        <span className={MISSED_DOT}>
          <VisuallyHidden.Root>Missed</VisuallyHidden.Root>
        </span>
      )}
    </span>
  );
}

export function StudentSessionCalendar({ student }: StudentSessionCalendarProps) {
  const [today] = useState(getWibToday);
  const [month, setMonth] = useState(() => parseMonthKey(today.slice(0, 7))!);
  const { data, isLoading, isError, refetch } = useGetStudentSessions(student);
  const marksByDate = useMemo(() => getMarksByDate(data ?? [], toWibDateKey), [data]);

  if (!student.organizationId) {
    return (
      <p className="text-muted-foreground p-5 text-sm">This student has not joined a cohort yet.</p>
    );
  }
  if (isError) {
    return <ErrorState title="Attendance could not be loaded." onRetry={() => void refetch()} />;
  }

  return (
    <div className="flex flex-col gap-4 p-5">
      <Calendar
        variant="compact"
        month={month}
        onMonthChange={setMonth}
        today={today}
        renderDay={({ dateKey }) => {
          const marks = marksByDate.get(dateKey);
          return marks && <DayMarks {...marks} />;
        }}
      />
      <div className="text-muted-foreground flex items-center gap-4 text-sm">
        <p className="flex items-center gap-1.5">
          <span className={ATTENDED_DOT} />
          Attended
        </p>
        <p className="flex items-center gap-1.5">
          <span className={MISSED_DOT} />
          Missed
        </p>
        {isLoading && (
          <p role="status" className="ml-auto">
            Loading attendance…
          </p>
        )}
      </div>
    </div>
  );
}
