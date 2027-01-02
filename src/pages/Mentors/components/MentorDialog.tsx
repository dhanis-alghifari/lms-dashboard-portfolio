import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { RichText } from '@/components/RichText';
import type { Mentor } from '@/types/mentor.types';
import { ExpertiseList } from './ExpertiseList';
import { MentorAvatar } from './MentorAvatar';
import { MentorBanner } from './MentorBanner';
import { MentorIdentity } from './MentorIdentity';

interface MentorDialogProps {
  mentor: Mentor;
  onClose: () => void;
  onEdit: (mentor: Mentor) => void;
}

export function MentorDialog({ mentor, onClose, onEdit }: MentorDialogProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content maxWidth="max-w-250" className="flex flex-col p-0">
        <MentorBanner className="shrink-0" />
        <Dialog.Close />
        <div className="relative -mt-15 shrink-0 space-y-5 px-6">
          <MentorAvatar mentor={mentor} />
          <MentorIdentity
            mentor={mentor}
            renderName={(name) => (
              <Dialog.Title className="text-base leading-6 font-normal tracking-normal">
                {name}
              </Dialog.Title>
            )}
          />
        </div>
        <div tabIndex={0} className="mt-5 h-100 min-h-24 space-y-5 overflow-y-auto px-6">
          <ExpertiseList expertises={mentor.expertises} />
          <div className="space-y-3.5">
            <h3 className="text-sm">About this mentor</h3>
            <RichText source={mentor.longDescription} variant="profile" />
          </div>
        </div>
        <Dialog.Footer className="shrink-0 px-6 pb-6">
          <Button
            variant="secondary"
            className="min-w-12.75 shadow-none!"
            onClick={() => onEdit(mentor)}
          >
            Edit
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
