import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';

interface CourseThumbnailProps {
  src: string | null;
  className?: string;
}

// The course title is always shown next to the image, so the image itself is decorative.
export function CourseThumbnail({ src, className }: CourseThumbnailProps) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        className={cn('shrink-0 rounded-lg object-cover', className)}
      />
    );
  }
  return (
    <div
      className={cn(
        'bg-line text-muted-foreground grid shrink-0 place-items-center rounded-lg',
        className
      )}
    >
      <Icon.Courses className="size-5" />
    </div>
  );
}
