import { useState } from 'react';
import { Button } from '@/components/Button';
import { Calendar } from '@/components/calendar';
import { toMonthKey } from '@/components/calendar/calendar.utils';
import { Card } from '@/components/Card';
import { CohortFilter } from '@/components/CohortFilter';
import { PageHeader } from '@/components/PageHeader';
import { cn } from '@/utils/cn';
import { ActivityPanel } from './components/ActivityPanel';
import { ScheduleDayContent } from './components/ScheduleDayContent';
import { ACTIVITY_KINDS } from './constants/activity.constants';
import { useSchedule } from './hooks/useSchedule';

export function SchedulePage() {
  const [openDate, setOpenDate] = useState<string | null>(null);
  const schedule = useSchedule();
  const { month, activitiesByDate } = schedule;

  const monthKey = toMonthKey(month);
  const openActivities = openDate ? activitiesByDate.get(openDate) : undefined;
  const isMonthEmpty = ![...activitiesByDate.keys()].some((dateKey) =>
    dateKey.startsWith(monthKey)
  );

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Schedule</PageHeader.Title>
          <PageHeader.Description>Manage sessions, assignments, and events</PageHeader.Description>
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
              const activities = activitiesByDate.get(dateKey);
              return (
                activities && (
                  <ScheduleDayContent
                    dateKey={dateKey}
                    activities={activities}
                    onOpen={() => setOpenDate(dateKey)}
                  />
                )
              );
            }}
          />
        </div>

        <div className="text-muted-foreground flex min-h-15 items-center gap-4 px-5 text-sm">
          {Object.values(ACTIVITY_KINDS).map(({ label, dot }) => (
            <p key={label} className="flex items-center gap-1">
              <span className={cn('size-1.5 rounded-full', dot)} />
              {label}
            </p>
          ))}
          {schedule.isError ? (
            <div role="alert" className="ml-auto flex items-center gap-3">
              Some activities could not be loaded.
              <Button variant="secondary" onClick={schedule.retry}>
                <Button.Label>Try Again</Button.Label>
              </Button>
            </div>
          ) : (
            <p role="status" className="ml-auto">
              {schedule.isLoading && 'Loading activities…'}
              {!schedule.isLoading && isMonthEmpty && 'Nothing scheduled this month'}
            </p>
          )}
        </div>
      </Card>

      {openActivities && (
        <ActivityPanel activities={openActivities} onClose={() => setOpenDate(null)} />
      )}
    </div>
  );
}
