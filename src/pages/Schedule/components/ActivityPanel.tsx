import { Dialog } from '@/components/Dialog';
import type { Activity } from '../types/activity.types';
import { ActivityCard } from './ActivityCard';

interface ActivityPanelProps {
  activities: Activity[];
  onClose: () => void;
}

// The shared dialog, docked to the right edge instead of centred.
const PANEL_STYLES =
  'top-5 right-5 bottom-5 left-auto max-h-none max-w-130 translate-x-0 translate-y-0 border-y-0 border-r-0 p-0';

export function ActivityPanel({ activities, onClose }: ActivityPanelProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content className={PANEL_STYLES}>
        <Dialog.Header className="border-line border-b px-5 py-3.5">
          <Dialog.Title className="text-base leading-6 tracking-normal">Activity</Dialog.Title>
          <Dialog.Close className="top-3" />
        </Dialog.Header>
        <ul className="flex flex-col gap-6 px-5 py-4">
          {activities.map((activity) => (
            <ActivityCard key={`${activity.kind}-${activity.id}`} activity={activity} />
          ))}
        </ul>
      </Dialog.Content>
    </Dialog>
  );
}
