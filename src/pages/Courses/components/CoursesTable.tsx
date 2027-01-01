import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { StatusPill } from '@/components/StatusPill';
import { Table } from '@/components/Table';
import { COURSE_COLUMNS } from '../constants/courses.constants';
import type { CourseListItem } from '../types/courses.types';
import { CourseModuleCount } from './CourseModuleCount';
import { CourseThumbnail } from './CourseThumbnail';

interface CoursesTableProps {
  courses: CourseListItem[];
  isLoading: boolean;
  isSearching: boolean;
}

export function CoursesTable({ courses, isLoading, isSearching }: CoursesTableProps) {
  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={COURSE_COLUMNS} rowCount={7} />;
    if (courses.length === 0) {
      const message = isSearching ? 'No courses match your search' : 'No courses yet';
      return <Table.Empty colSpan={COURSE_COLUMNS.length} message={message} />;
    }
    return courses.map((course) => (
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
          <CourseModuleCount courseId={course.id} />
        </Table.Cell>
        <Table.Cell>
          <div className="flex flex-wrap gap-2 py-2">
            {course.organizations.map((organization) => (
              <Badge key={organization.id}>{organization.name}</Badge>
            ))}
          </div>
        </Table.Cell>
        <Table.Cell>
          <StatusPill variant={course.isPublished ? 'published' : 'unpublished'} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-250">
      <Table.Header columns={COURSE_COLUMNS} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
