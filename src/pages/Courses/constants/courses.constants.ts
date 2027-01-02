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
  { key: 'title', label: 'Title', className: 'w-76.25', sortable: true },
  { key: 'description', label: 'Description', className: '', sortable: true },
  { key: 'modules', label: 'Modules', className: 'w-30.5', sortable: true },
  { key: 'organization', label: 'Organization', className: 'w-30.5', sortable: true },
  { key: 'status', label: 'Status', className: 'w-30.5', sortable: true },
  { key: 'actions', label: '', className: 'w-18.25', variant: 'action' },
];

export const SECTION_COLUMNS: TableColumn[] = [
  { key: 'position', label: 'Position', className: 'w-29.25', sortable: true },
  { key: 'name', label: 'Name', className: '', sortable: true },
  { key: 'modules', label: 'Modules', className: 'w-48.75', sortable: true },
  { key: 'actions', label: '', className: 'w-29.25', variant: 'action' },
];

export const MODULE_COLUMNS: TableColumn[] = [
  { key: 'position', label: 'Position', className: 'w-20.25', sortable: true },
  { key: 'title', label: 'Title', className: '', sortable: true },
  { key: 'type', label: 'Type', className: 'w-50.75', sortable: true },
  { key: 'duration', label: 'Duration', className: 'w-33.75', sortable: true },
  { key: 'preview', label: 'Preview', className: 'w-33.75', sortable: true },
  { key: 'actions', label: '', className: 'w-20.25', variant: 'action' },
];
