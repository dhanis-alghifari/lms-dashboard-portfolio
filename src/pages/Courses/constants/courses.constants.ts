import type { TableColumn } from '@/components/Table';
import type { CourseFormData } from '../schema/course.schema';
import type { CourseFilterParams, PageParams, SectionAddress } from '../types/courses.types';

const courseDetailKey = (courseId: string) => ['courses', 'detail', courseId] as const;

export const COURSE_QUERY_KEYS = {
  lists: ['courses', 'list'] as const,
  list: (filters: CourseFilterParams) => ['courses', 'list', filters] as const,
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
  { key: 'title', label: 'Title', className: 'w-76.25' },
  { key: 'description', label: 'Description', className: '' },
  { key: 'modules', label: 'Modules', className: 'w-30.5' },
  { key: 'organization', label: 'Organization', className: 'w-30.5' },
  { key: 'status', label: 'Status', className: 'w-30.5' },
  { key: 'actions', label: '', className: 'w-18.25', variant: 'action' },
];

export const SECTION_COLUMNS: TableColumn[] = [
  { key: 'position', label: 'Position', className: 'w-29.25' },
  { key: 'name', label: 'Name', className: '' },
  { key: 'modules', label: 'Modules', className: 'w-48.75' },
  { key: 'actions', label: '', className: 'w-29.25', variant: 'action' },
];

export const MODULE_COLUMNS: TableColumn[] = [
  { key: 'position', label: 'Position', className: 'w-20.25' },
  { key: 'title', label: 'Title', className: '' },
  { key: 'type', label: 'Type', className: 'w-50.75' },
  { key: 'duration', label: 'Duration', className: 'w-33.75' },
  { key: 'preview', label: 'Preview', className: 'w-33.75' },
  { key: 'actions', label: '', className: 'w-20.25', variant: 'action' },
];

export const VISIT_PAGE = { offset: 0, limit: 100 };
