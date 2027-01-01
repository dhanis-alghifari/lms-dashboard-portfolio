import { formatDateKey } from '@/components/calendar/calendar.utils';
import type { LiveSession } from '@/types/liveSession.types';

interface ScheduleDayContentProps {
  dateKey: string;
  sessions: LiveSession[];
  onOpen: () => void;
}

const MAX_VISIBLE_ROWS = 2;

export function ScheduleDayContent({ dateKey, sessions, onOpen }: ScheduleDayContentProps) {
  // A third session would not fit, so the last row turns into a counter.
  const isOverflowing = sessions.length > MAX_VISIBLE_ROWS;
  const visible = isOverflowing ? sessions.slice(0, MAX_VISIBLE_ROWS - 1) : sessions;
  const activityLabel = sessions.length === 1 ? '1 activity' : `${sessions.length} activities`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${formatDateKey(dateKey)}, ${activityLabel}`}
      // The invisible layer makes the whole cell clickable, including the date.
      className="group flex min-w-0 cursor-pointer flex-col gap-1 text-left text-xs outline-none after:absolute after:inset-0 hover:after:bg-white/3 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-white"
    >
      {visible.map((session) => (
        <span key={session.id} className="flex w-full items-center gap-1.5">
          <span className="bg-live-session size-2 shrink-0 rounded-full" />
          <span className="truncate">{session.title}</span>
        </span>
      ))}
      {isOverflowing && (
        <span className="text-muted-foreground pl-3.5">
          +{sessions.length - visible.length} more
        </span>
      )}
    </button>
  );
}
