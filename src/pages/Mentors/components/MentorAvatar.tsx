import { Avatar } from '@/components/Avatar';
import type { Mentor } from '@/types/mentor.types';

interface MentorAvatarProps {
  mentor: Mentor;
}

export function MentorAvatar({ mentor }: MentorAvatarProps) {
  const initials = (mentor.firstName.charAt(0) + mentor.lastName.charAt(0)).toUpperCase();

  return (
    <Avatar
      src={mentor.avatarUrl}
      alt={mentor.fullName}
      initials={initials}
      className="size-30 border-0 text-3xl"
    />
  );
}
