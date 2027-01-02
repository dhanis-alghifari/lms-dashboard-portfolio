import banner from '@/assets/mentor-banner.webp';
import { Avatar } from '@/components/Avatar';
import { Icon } from '@/components/icons';
import type { Mentor } from '@/types/mentor.types';
import { cn } from '@/utils/cn';

interface MentorIdentityProps {
  mentor: Mentor;
  renderName?: (name: string) => React.ReactNode;
}

export function MentorIdentity({ mentor, renderName }: MentorIdentityProps) {
  const initials = (mentor.firstName.charAt(0) + mentor.lastName.charAt(0)).toUpperCase();

  return (
    <div>
      <img src={banner} alt="" className="border-line h-40 w-full border-b object-cover" />
      <div className={cn('relative -mt-20 space-y-5 pt-5', renderName ? 'px-6' : 'px-7.5')}>
        <Avatar
          src={mentor.avatarUrl}
          alt={mentor.fullName}
          initials={initials}
          className="size-30 text-3xl"
        />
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
      </div>
    </div>
  );
}
