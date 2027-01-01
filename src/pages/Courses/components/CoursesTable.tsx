import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { StatusPill } from '@/components/StatusPill';
import { Table } from '@/components/Table';
import { useTableSort } from '@/hooks/useTableSort';
import { COURSE_COLUMNS } from '../constants/courses.constants';
import { useGetModuleCounts } from '../hooks/useCourses';
import type { CourseListItem } from '../types/courses.types';
import { CourseRowActions } from './CourseRowActions';
import { CourseThumbnail } from './CourseThumbnail';
import { ModuleCount } from './ModuleCount';

interface CoursesTableProps {
  courses: CourseListItem[];
  isLoading: boolean;
  isSearching: boolean;
  onEdit: (course: CourseListItem) => void;
  onRemove: (course: CourseListItem) => void;
}

export function CoursesTable({
  courses,
  isLoading,
  isSearching,
  onEdit,
  onRemove,
}: CoursesTableProps) {
  const moduleCounts = useGetModuleCounts(courses);
  const { sortedRows, sort, toggleSort } = useTableSort(courses, {
    title: ({ title }) => title,
    description: ({ description }) => description,
    modules: ({ id }) => moduleCounts.get(id)?.data?.moduleCount ?? 0,
    organization: ({ organizations }) => organizations.map(({ name }) => name).join(', '),
    status: ({ isPublished }) => (isPublished ? 'Published' : 'Unpublished'),
  });

  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={COURSE_COLUMNS} rowCount={7} />;
    if (courses.length === 0) {
      const message = isSearching ? 'No courses match your search' : 'No courses yet';
      return <Table.Empty colSpan={COURSE_COLUMNS.length} message={message} />;
    }
    return sortedRows.map((course) => (
      <Table.Row key={course.id} className="h-18.25">
        <Table.Cell>
          <Link
            to={`/courses/${course.id}`}
            className="hover:text-primary flex items-center gap-3 font-medium"
          >
            <CourseThumbnail src={course.thumbnailUrl} className="h-12 w-22" />
            <span className="truncate">{course.title}</span>
          </Link>
        </Table.Cell>
        <Table.Cell className="truncate">{course.description}</Table.Cell>
        <Table.Cell>
          <ModuleCount totals={moduleCounts.get(course.id)} />
        </Table.Cell>
        <Table.Cell>
          <div className="flex flex-wrap gap-2 py-3">
            {course.organizations.map((organization) => (
              <Badge key={organization.id}>{organization.name}</Badge>
            ))}
          </div>
        </Table.Cell>
        <Table.Cell>
          <StatusPill variant={course.isPublished ? 'published' : 'unpublished'} />
        </Table.Cell>
        <Table.Cell className="text-right">
          <CourseRowActions course={course} onEdit={onEdit} onRemove={onRemove} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-250">
      <Table.Header columns={COURSE_COLUMNS} sort={sort} onSort={toggleSort} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
