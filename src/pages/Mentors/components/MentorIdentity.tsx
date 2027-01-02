import { Icon } from '@/components/icons';
import type { Mentor } from '@/types/mentor.types';

interface MentorIdentityProps {
  mentor: Mentor;
  renderName?: (name: string) => React.ReactNode;
}

export function MentorIdentity({ mentor, renderName }: MentorIdentityProps) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0 space-y-2 wrap-anywhere">
        <div className="flex items-center gap-1.5">
          {renderName ? renderName(mentor.fullName) : <h2>{mentor.fullName}</h2>}
          <span aria-hidden="true">
            <Icon.Verified className="text-live-session size-5" />
          </span>
        </div>
        <p className="text-primary text-sm">{mentor.title}</p>
      </div>
      {mentor.companyLogoUrl && (
        <img src={mentor.companyLogoUrl} alt="" className="h-6 max-w-1/3 object-contain" />
      )}
    </div>
  );
}
