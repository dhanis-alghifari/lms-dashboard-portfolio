import { Card } from '@/components/Card';
import { Icon } from '@/components/icons';
import type { Mentor } from '@/types/mentor.types';
import { cn } from '@/utils/cn';
import { ExpertiseList } from './ExpertiseList';
import { MentorIdentity } from './MentorIdentity';

interface MentorCardProps {
  mentor: Mentor;
  onSelect: (mentor: Mentor) => void;
}

export function MentorCard({ mentor, onSelect }: MentorCardProps) {
  return (
    <Card className="flex flex-col shadow-none">
      <MentorIdentity mentor={mentor} />
      <Card.Body className="space-y-5 px-7.5 py-5">
        <p className="text-muted-foreground text-sm wrap-anywhere">{mentor.shortDescription}</p>
        <ExpertiseList expertises={mentor.expertises} />
      </Card.Body>
      <Card.Footer className="mt-auto px-7.5 py-5">
        <button
          type="button"
          aria-label={`About ${mentor.fullName}`}
          onClick={() => onSelect(mentor)}
          className={cn(
            'flex h-10 w-full cursor-pointer items-center justify-center gap-1.5',
            'border-line rounded-md border text-sm font-medium'
          )}
        >
          <Icon.EyeOpen className="size-4 opacity-60" />
          About Mentor
        </button>
      </Card.Footer>
    </Card>
  );
}
