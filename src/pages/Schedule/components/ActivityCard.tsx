import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { formatWibLongDate, formatWibTime } from '@/utils/wibDate';
import { ACTIVITY_KINDS } from '../constants/activity.constants';
import type { Activity } from '../types/activity.types';

// The panel writes times as "7:00 pm", while the tables use "07:00 PM".
const formatTime = (isoDate: string) => formatWibTime(isoDate).replace(/^0/, '').toLowerCase();

function JoinMeeting({ joinUrl }: { joinUrl: string | null }) {
  if (!joinUrl) {
    return (
      <div className="flex flex-col gap-2">
        <Button className="h-10 w-full" disabled>
          <Button.Label>Join Meeting</Button.Label>
        </Button>
        <p className="text-subtle-foreground text-xs">This session has no meeting link.</p>
      </div>
    );
  }

  return (
    <a
      href={joinUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-primary hover:bg-primary-hover text-primary-foreground shadow-soft flex h-10 items-center justify-center rounded-md text-[13px] font-medium transition-colors"
    >
      Join Meeting
    </a>
  );
}

export function ActivityCard({ activity }: { activity: Activity }) {
  const { kind, title, description, at, session } = activity;
  const { label, dot } = ACTIVITY_KINDS[kind];

  return (
    <li className="bg-surface/50 shadow-soft flex flex-col gap-6 rounded-xl p-7.5">
      <p className="flex items-center gap-2">
        <span className={cn('size-4 rounded-full', dot)} />
        {label}
      </p>
      <h3 className="text-xl font-medium wrap-anywhere">{title}</h3>
      <div className="text-subtle-foreground flex flex-col gap-3 text-sm">
        <p className="flex items-center gap-1.5">
          <Icon.Calendar />
          {formatWibLongDate(at)}
        </p>
        <p className="flex items-center gap-1.5">
          <Icon.Clock />
          {session
            ? `${formatTime(at)} - ${formatTime(session.endAt)} WIB`
            : `Due ${formatTime(at)} WIB`}
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <p className="text-xs">Description:</p>
        <p className="text-subtle-foreground text-sm wrap-anywhere whitespace-pre-line">
          {description}
        </p>
      </div>
      {session && <JoinMeeting joinUrl={session.joinUrl} />}
    </li>
  );
}
