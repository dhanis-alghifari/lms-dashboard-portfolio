import { api } from '@/services/api';
import { API_ENDPOINTS } from '@/services/apiEndpoints';
import { apiIdSchema, buildApiBody } from '@/services/apiId';
import { createQueryParams } from '@/utils/queryParams';
import type { CourseFormData } from '../schema/course.schema';
import {
  apiCourseListResponseSchema,
  apiMentorListResponseSchema,
  apiTotalsResponseSchema,
} from '../schema/coursesApi.schema';
import type {
  ContentTotals,
  CourseFilterParams,
  CourseListItem,
  ListPage,
  MentorOption,
} from '../types/courses.types';

function getCoursePath(courseId: string) {
  return `${API_ENDPOINTS.COURSES}/${apiIdSchema.parse(courseId)}`;
}

export async function fetchCourses(filters: CourseFilterParams): Promise<ListPage<CourseListItem>> {
  const response = await api.get(`${API_ENDPOINTS.COURSES}?${createQueryParams(filters)}`);
  const { data, meta } = apiCourseListResponseSchema.parse(response);

  return {
    items: data.map((course) => ({
      id: course.id,
      title: course.title,
      description: course.description,
      thumbnailUrl: course.thumbnailUrl || null,
      organizations: (course.organizationCourses ?? []).flatMap(({ organization }) =>
        organization ? [organization] : []
      ),
      isPublished: Boolean(course.publishedAt),
    })),
    total: meta.total,
  };
}

export async function fetchTotals(path: string): Promise<ContentTotals> {
  const { data } = apiTotalsResponseSchema.parse(await api.get(`${path}/count`));
  return { moduleCount: data.totalModules, durationSeconds: data.totalDuration };
}

export function fetchCourseTotals(courseId: string) {
  return fetchTotals(getCoursePath(courseId));
}

export async function fetchMentors(): Promise<MentorOption[]> {
  const params = createQueryParams({ offset: 0, limit: 100 });
  const response = await api.get(`${API_ENDPOINTS.MENTORS}?${params}`);
  return apiMentorListResponseSchema.parse(response).data.map((mentor) => ({
    id: mentor.id,
    name: `${mentor.firstName} ${mentor.lastName ?? ''}`.trim(),
  }));
}

export function createCourse({ mentorId, organizationIds, ...fields }: CourseFormData) {
  return api.post(API_ENDPOINTS.COURSES, buildApiBody(fields, { mentorId, organizationIds }));
}
