import { formatModuleCount } from '@/utils/formatDuration';
import { useGetCourseTotals } from '../hooks/useCourses';

interface CourseModuleCountProps {
  courseId: string;
}

// The course list has no module count, so each visible row asks for its own total.
export function CourseModuleCount({ courseId }: CourseModuleCountProps) {
  const { data, isLoading } = useGetCourseTotals(courseId);

  if (isLoading) return <span className="text-muted-foreground">…</span>;
  return <>{data ? formatModuleCount(data.moduleCount) : '-'}</>;
}
