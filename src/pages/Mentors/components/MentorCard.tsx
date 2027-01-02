import { Card } from '@/components/Card';
import { Icon } from '@/components/icons';
import type { Mentor } from '@/types/mentor.types';
import { cn } from '@/utils/cn';
import { ExpertiseList } from './ExpertiseList';
import { MentorAvatar } from './MentorAvatar';
import { MentorBanner } from './MentorBanner';
import { MentorIdentity } from './MentorIdentity';

interface MentorCardProps {
  mentor: Mentor;
  onSelect: (mentor: Mentor) => void;
}

export function MentorCard({ mentor, onSelect }: MentorCardProps) {
  return (
    <Card className="flex flex-col">
      <MentorBanner className="border-line border-b" />
      <Card.Body className="relative -mt-20 grid flex-1 gap-5 px-7.5 py-5">
        <div>
          <MentorAvatar mentor={mentor} />
        </div>
        <div className="grid gap-4.5">
          <MentorIdentity mentor={mentor} />
          <p className="text-muted-foreground text-sm wrap-anywhere">{mentor.shortDescription}</p>
        </div>
        <ExpertiseList expertises={mentor.expertises} />
      </Card.Body>
      <Card.Footer className="px-7.5 py-5">
        <button
          type="button"
          aria-label={`About ${mentor.fullName}`}
          onClick={() => onSelect(mentor)}
          className={cn(
            'flex h-10 w-full cursor-pointer items-center justify-center gap-1.5',
            'border-line hover:bg-line rounded-md border text-sm font-medium transition-colors'
          )}
        >
          <Icon.Eye className="opacity-60" />
          About Mentor
        </button>
      </Card.Footer>
    </Card>
  );
}
