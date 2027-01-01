import { formatDateKey } from '@/components/calendar/calendar.utils';
import { cn } from '@/utils/cn';
import { ACTIVITY_KINDS } from '../constants/activity.constants';
import type { Activity } from '../types/activity.types';

interface ScheduleDayContentProps {
  dateKey: string;
  activities: Activity[];
  onOpen: () => void;
}

// Four markers fit the narrowest cell. Beyond that, the last one turns into a counter.
const MAX_MARKERS = 4;

export function ScheduleDayContent({ dateKey, activities, onOpen }: ScheduleDayContentProps) {
  const isOverflowing = activities.length > MAX_MARKERS;
  const visible = isOverflowing ? activities.slice(0, MAX_MARKERS - 1) : activities;
  const titles = activities.map(({ kind, title }) => `${ACTIVITY_KINDS[kind].label}: ${title}`);

  return (
    <button
      type="button"
      onClick={onOpen}
      title={titles.join('\n')}
      aria-label={`${formatDateKey(dateKey)}. ${titles.join(', ')}`}
      // The invisible layer makes the whole cell clickable, including the date.
      className="mt-auto flex h-4 cursor-pointer items-center gap-1.5 text-xs outline-none after:absolute after:inset-0 hover:after:bg-white/3 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-white"
    >
      {visible.map(({ id, kind }) => (
        <span
          key={`${kind}-${id}`}
          className={cn('size-4 shrink-0 rounded-full', ACTIVITY_KINDS[kind].dot)}
        />
      ))}
      {isOverflowing && (
        <span className="text-muted-foreground">+{activities.length - visible.length}</span>
      )}
    </button>
  );
}
