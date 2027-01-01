import { Badge } from '@/components/Badge';
import { Icon } from '@/components/icons';
import { useOrganizations } from '@/hooks/useOrganizations';
import { formatDuration, formatModuleCount } from '@/utils/formatDuration';
import { toWibDateKey } from '@/utils/wibDate';
import type { ContentTotals, CourseDetail } from '../types/courses.types';
import { CourseThumbnail } from './CourseThumbnail';

interface ContentHeaderProps {
  title: string;
  course: CourseDetail;
  totals: ContentTotals | undefined;
  updatedAt: string;
  actions?: React.ReactNode;
}

// The course page and the section page share this header. A section has no description or
// image of its own in the API, so both come from the course.
export function ContentHeader({ title, course, totals, updatedAt, actions }: ContentHeaderProps) {
  const { data: organizations = [] } = useOrganizations();
  const cohorts = organizations.filter(({ id }) => course.organizationIds.includes(id));

  return (
    <header className="flex items-start justify-between gap-7.5">
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <h1 className="text-foreground text-4xl font-semibold wrap-anywhere">{title}</h1>
        <div className="flex flex-col gap-2.5">
          <h2 className="text-foreground text-base font-semibold">Course Description</h2>
          <p className="text-muted-foreground text-base wrap-anywhere">{course.description}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-4.5 gap-y-2 text-sm">
          <li className="flex items-center gap-1.5">
            <Icon.Module className="text-muted-foreground" />
            {totals ? formatModuleCount(totals.moduleCount) : '-'}
          </li>
          <li className="flex items-center gap-1.5">
            <Icon.Clock className="text-muted-foreground" />
            {formatDuration(totals?.durationSeconds ?? null)}
          </li>
          <li className="flex items-center gap-1.5">
            <Icon.Calendar className="text-muted-foreground" />
            Updated {toWibDateKey(updatedAt)}
          </li>
          {cohorts.map((cohort) => (
            <li key={cohort.id}>
              <Badge>{cohort.name}</Badge>
            </li>
          ))}
        </ul>
        {actions && <div className="flex items-center gap-2.5">{actions}</div>}
      </div>
      <CourseThumbnail
        src={course.thumbnailUrl}
        className="aspect-[456/300] w-41/100 max-w-114 rounded-xl"
      />
    </header>
  );
}
