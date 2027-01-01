import type { QueryParams } from '@/utils/queryParams';
import type { OrganizationItem } from '@/types/organization.types';

/** The values the course form can change. */
export interface EditableCourse {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string | null;
  mentorId: string;
  organizationIds: string[];
}

export interface CourseListItem extends EditableCourse {
  organizations: OrganizationItem[];
  isPublished: boolean;
}

export interface CourseDetail extends EditableCourse {
  isPublished: boolean;
  updatedAt: string;
}

export interface ContentTotals {
  moduleCount: number;
  durationSeconds: number;
}

export interface CourseSection {
  name: string;
  position: number;
  updatedAt: string;
}

export interface CourseModule {
  title: string;
  description: string;
  position: number;
  type: 'video';
  source: 'youtube_url' | 'live_session';
  videoUrl: string | null;
  durationSeconds: number | null;
  isPreparing: boolean;
}

export interface MentorOption {
  id: string;
  name: string;
}

export interface ListPage<T> {
  items: T[];
  total: number;
}

export interface CourseFilterParams extends QueryParams {
  offset: number;
  limit: number;
  query?: string;
}

export interface PageParams extends QueryParams {
  offset: number;
  limit: number;
}

// Sections and modules have no id in the API. Their 1-based position is the address.
export interface SectionAddress {
  courseId: string;
  sectionPosition: number;
}

export interface ModuleAddress extends SectionAddress {
  modulePosition: number;
}
