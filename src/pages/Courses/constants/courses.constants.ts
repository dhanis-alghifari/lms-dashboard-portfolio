import type { TableColumn } from '@/components/Table';
import type { CourseFormData } from '../schema/course.schema';
import type { CourseFilterParams, PageParams, SectionAddress } from '../types/courses.types';

const courseDetailKey = (courseId: string) => ['courses', 'detail', courseId] as const;

// Everything inside a course sits under its detail key, so one invalidation refreshes
// positions, counts and durations together after content is added, moved or removed.
export const COURSE_QUERY_KEYS = {
  lists: ['courses', 'list'] as const,
  list: (filters: CourseFilterParams) => ['courses', 'list', filters] as const,
  mentors: ['mentors'] as const,
  detail: courseDetailKey,
  courseTotals: (courseId: string) => [...courseDetailKey(courseId), 'totals'] as const,
  sections: (courseId: string, page: PageParams) =>
    [...courseDetailKey(courseId), 'sections', page] as const,
  section: ({ courseId, sectionPosition }: SectionAddress) =>
    [...courseDetailKey(courseId), 'section', sectionPosition] as const,
  sectionTotals: ({ courseId, sectionPosition }: SectionAddress) =>
    [...courseDetailKey(courseId), 'section', sectionPosition, 'totals'] as const,
  modules: ({ courseId, sectionPosition }: SectionAddress, page: PageParams) =>
    [...courseDetailKey(courseId), 'section', sectionPosition, 'modules', page] as const,
};

export const INITIAL_COURSE_FORM: CourseFormData = {
  thumbnailUrl: '',
  mentorId: '',
  title: '',
  description: '',
  organizationIds: [],
};

export const COURSE_COLUMNS: TableColumn[] = [
  { key: 'title', label: 'Title', className: 'w-88' },
  { key: 'description', label: 'Description', className: '' },
  { key: 'modules', label: 'Modules', className: 'w-31' },
  { key: 'organization', label: 'Organization', className: 'w-31' },
  { key: 'status', label: 'Status', className: 'w-36' },
];
