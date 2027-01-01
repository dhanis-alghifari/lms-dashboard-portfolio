import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { Icon } from '@/components/icons';
import type { LiveSession } from '@/types/liveSession.types';
import { formatWibLongDate, formatWibTime } from '@/utils/wibDate';

interface ActivityPanelProps {
  sessions: LiveSession[];
  onClose: () => void;
}

// The shared dialog, docked to the right edge instead of centred.
const PANEL_STYLES =
  'top-5 right-0 bottom-5 left-auto max-h-none max-w-130 translate-x-0 translate-y-0 rounded-l-lg rounded-r-none border-y-0 border-r-0 p-0';

function JoinMeeting({ joinUrl }: { joinUrl: string | null }) {
  if (!joinUrl) {
    return (
      <div className="flex flex-col gap-2">
        <Button className="h-10 w-full" disabled>
          <Button.Label>Join Meeting</Button.Label>
        </Button>
        <p className="text-muted-foreground text-xs">This session has no meeting link.</p>
      </div>
    );
  }

  return (
    <a
      href={joinUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-primary hover:bg-primary-hover flex h-10 items-center justify-center rounded-md text-sm font-medium text-white transition-colors"
    >
      Join Meeting
    </a>
  );
}

export function ActivityPanel({ sessions, onClose }: ActivityPanelProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content className={PANEL_STYLES}>
        <Dialog.Header className="border-line border-b px-5 py-3">
          <Dialog.Title className="text-base">Activity</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <ul className="flex flex-col gap-4 p-5">
          {sessions.map((session) => (
            <li key={session.id} className="bg-surface/50 flex flex-col gap-5 rounded-xl p-7.5">
              <p className="flex items-center gap-2">
                <span className="bg-live-session size-4 rounded-full" />
                Live Session
              </p>
              <h3 className="text-xl font-medium wrap-anywhere">{session.title}</h3>
              <div className="text-muted-foreground flex flex-col gap-3 text-sm">
                <p className="flex items-center gap-1.5">
                  <Icon.Calendar />
                  {formatWibLongDate(session.startAt)}
                </p>
                <p className="flex items-center gap-1.5">
                  <Icon.Clock />
                  {formatWibTime(session.startAt)} - {formatWibTime(session.endAt)} WIB
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-xs">Description:</p>
                <p className="text-muted-foreground text-sm wrap-anywhere whitespace-pre-line">
                  {session.description}
                </p>
              </div>
              <JoinMeeting joinUrl={session.joinUrl} />
            </li>
          ))}
        </ul>
      </Dialog.Content>
    </Dialog>
  );
}
