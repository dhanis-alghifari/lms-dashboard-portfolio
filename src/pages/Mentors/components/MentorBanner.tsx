import banner from '@/assets/mentor-banner.webp';
import { cn } from '@/utils/cn';

interface MentorBannerProps {
  className?: string;
}

export function MentorBanner({ className }: MentorBannerProps) {
  return <img src={banner} alt="" className={cn('h-40 w-full object-cover', className)} />;
}
