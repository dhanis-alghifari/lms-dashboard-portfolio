import { Card } from '@/components/Card';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';
import { formatDuration } from '@/utils/formatDuration';
import { VISIT_PAGE } from '../constants/courses.constants';
import { useGetModules } from '../hooks/useCourseContent';
import type { CourseSection } from '../types/courses.types';
import { WatchLink } from './WatchLink';

interface SectionLessonsProps {
  courseId: string;
  section: CourseSection;
}

export function SectionLessons({ courseId, section }: SectionLessonsProps) {
  const modulesQuery = useGetModules({ courseId, sectionPosition: section.position }, VISIT_PAGE);

  const renderLessons = () => {
    if (modulesQuery.isError) {
      return (
        <ErrorState title="Lessons could not be loaded." onRetry={() => modulesQuery.refetch()} />
      );
    }
    if (!modulesQuery.data) return <Skeleton className="m-5 h-16" />;
    if (modulesQuery.data.items.length === 0) {
      return <p className="text-muted-foreground p-5 text-sm">No lessons in this section yet.</p>;
    }
    return (
      <ol>
        {modulesQuery.data.items.map((module) => (
          <li
            key={module.position}
            className="border-line flex items-center gap-4 border-b px-5 py-4 text-sm last:border-b-0"
          >
            <span className="text-muted-foreground w-5">{module.position}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{module.title}</p>
              <p className="text-muted-foreground truncate">{module.description}</p>
            </div>
            <span className="text-muted-foreground">{formatDuration(module.durationSeconds)}</span>
            <WatchLink module={module} />
          </li>
        ))}
      </ol>
    );
  };

  return (
    <Card>
      <Card.Header className="px-5 py-4">
        <h2 className="text-base font-semibold wrap-anywhere">{section.name}</h2>
      </Card.Header>
      <Card.Body>{renderLessons()}</Card.Body>
    </Card>
  );
}
