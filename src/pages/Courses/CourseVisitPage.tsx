import { useParams } from 'react-router';
import { Card } from '@/components/Card';
import { ContentNotFound } from '@/components/ContentNotFound';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';
import { isNotFound } from '@/services/apiError';
import { ContentHeader } from './components/ContentHeader';
import { SectionLessons } from './components/SectionLessons';
import { VISIT_PAGE } from './constants/courses.constants';
import { useGetSections } from './hooks/useCourseContent';
import { useGetCourse, useGetCourseTotals } from './hooks/useCourses';

export function CourseVisitPage() {
  const { courseId = '' } = useParams();
  const courseQuery = useGetCourse(courseId);
  const totalsQuery = useGetCourseTotals(courseId);
  const sectionsQuery = useGetSections(courseId, VISIT_PAGE);

  if (isNotFound(courseQuery.error)) {
    return (
      <ContentNotFound title="Course not found" backTo="/courses" backLabel="Back to courses" />
    );
  }
  if (courseQuery.isError || sectionsQuery.isError) {
    return (
      <ErrorState
        title="The course could not be loaded."
        onRetry={() => {
          courseQuery.refetch();
          sectionsQuery.refetch();
        }}
      />
    );
  }
  if (!courseQuery.data || !sectionsQuery.data) return <Skeleton className="h-75 w-full" />;

  const course = courseQuery.data;
  const sections = sectionsQuery.data.items;

  return (
    <div className="flex flex-col gap-7.5">
      {!course.isPublished && (
        <p role="status" className="border-line bg-surface rounded-xl border p-4 text-sm">
          Preview only. Students can open this course after it is published.
        </p>
      )}
      <ContentHeader
        title={course.title}
        course={course}
        totals={totalsQuery.data}
        updatedAt={course.updatedAt}
      />
      {sections.length === 0 && (
        <Card>
          <p className="text-muted-foreground p-5 text-sm">This course has no lessons yet.</p>
        </Card>
      )}
      {sections.map((section) => (
        <SectionLessons key={section.position} courseId={courseId} section={section} />
      ))}
    </div>
  );
}
