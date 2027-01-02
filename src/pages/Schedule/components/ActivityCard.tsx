import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { formatWibLongDate, formatWibTime } from '@/utils/wibDate';
import { ACTIVITY_KINDS } from '../constants/activity.constants';
import type { Activity } from '../types/activity.types';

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
        <p title="Jakarta time (WIB)" className="flex items-center gap-1.5">
          <Icon.Clock />
          {session ? `${formatTime(at)} - ${formatTime(session.endAt)}` : `Due ${formatTime(at)}`}
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <p className="text-xs">Description:</p>
        <p className="text-subtle-foreground text-sm wrap-anywhere whitespace-pre-line">
          {description}
        </p>
      </div>
      {kind === 'assignment' && (
        <Link
          to={`/assignments/${activity.id}`}
          className="text-primary self-start text-sm font-medium hover:underline"
        >
          View assignment
        </Link>
      )}
      {session && <JoinMeeting joinUrl={session.joinUrl} />}
    </li>
  );
}
