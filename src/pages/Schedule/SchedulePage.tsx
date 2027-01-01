import { useState } from 'react';
import { Button } from '@/components/Button';
import { Calendar } from '@/components/calendar';
import { toMonthKey } from '@/components/calendar/calendar.utils';
import { Card } from '@/components/Card';
import { CohortFilter } from '@/components/CohortFilter';
import { PageHeader } from '@/components/PageHeader';
import { ActivityPanel } from './components/ActivityPanel';
import { ScheduleDayContent } from './components/ScheduleDayContent';
import { useSchedule } from './hooks/useSchedule';

export function SchedulePage() {
  const [openDate, setOpenDate] = useState<string | null>(null);
  const schedule = useSchedule();
  const { month, sessionsByDate } = schedule;

  const monthKey = toMonthKey(month);
  const openSessions = openDate ? sessionsByDate.get(openDate) : undefined;
  const monthTotal = [...sessionsByDate].reduce(
    (total, [dateKey, sessions]) => total + (dateKey.startsWith(monthKey) ? sessions.length : 0),
    0
  );

  const getSummary = () => {
    if (schedule.isLoading) return 'Loading sessions…';
    if (monthTotal === 0) return 'No live sessions this month';
    return monthTotal === 1
      ? '1 live session this month'
      : `${monthTotal} live sessions this month`;
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Schedule</PageHeader.Title>
          <PageHeader.Description>See when each cohort meets</PageHeader.Description>
        </div>
        <PageHeader.Action>
          <CohortFilter
            value={schedule.cohortId}
            onChange={schedule.setCohort}
            cohorts={schedule.cohorts}
            className="w-50"
          />
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <div className="overflow-x-auto">
          <Calendar
            variant="expanded"
            className="min-w-175"
            month={month}
            onMonthChange={schedule.setMonth}
            today={schedule.today}
            renderDay={({ dateKey }) => {
              const sessions = sessionsByDate.get(dateKey);
              return (
                sessions && (
                  <ScheduleDayContent
                    dateKey={dateKey}
                    sessions={sessions}
                    onOpen={() => setOpenDate(dateKey)}
                  />
                )
              );
            }}
          />
        </div>

        <div className="text-muted-foreground flex min-h-15 items-center justify-between px-5 text-sm">
          <p className="flex items-center gap-1.5">
            <span className="bg-live-session size-1.5 rounded-full" />
            Live Session
          </p>
          {schedule.isError ? (
            <div role="alert" className="flex items-center gap-3">
              Live sessions could not be loaded.
              <Button variant="secondary" onClick={schedule.retry}>
                <Button.Label>Try Again</Button.Label>
              </Button>
            </div>
          ) : (
            <p role="status">{getSummary()}</p>
          )}
        </div>
      </Card>

      {openSessions && <ActivityPanel sessions={openSessions} onClose={() => setOpenDate(null)} />}
    </div>
  );
}
