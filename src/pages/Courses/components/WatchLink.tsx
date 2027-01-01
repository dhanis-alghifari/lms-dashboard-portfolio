import { toYouTubeWatchUrl } from '@/utils/youtube';
import type { CourseModule } from '../types/courses.types';

interface WatchLinkProps {
  module: CourseModule;
}

const WATCH_STYLES =
  'border-line bg-main shadow-soft inline-flex h-8.5 items-center rounded-md border px-3 text-[13px] font-medium';

// Lessons open on YouTube. Only recognised YouTube links are turned into an anchor.
export function WatchLink({ module }: WatchLinkProps) {
  const watchUrl = module.videoUrl ? toYouTubeWatchUrl(module.videoUrl) : null;

  if (!watchUrl) {
    return (
      <span className="text-muted-foreground text-xs">
        {module.isPreparing ? 'Preparing' : 'Unavailable'}
      </span>
    );
  }

  return (
    <a
      href={watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${module.title} on YouTube`}
      className={`${WATCH_STYLES} hover:bg-line transition-colors`}
    >
      Watch
    </a>
  );
}
