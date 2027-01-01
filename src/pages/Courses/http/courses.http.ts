import { api } from '@/services/api';
import { ApiError } from '@/services/apiError';
import { API_ENDPOINTS } from '@/services/apiEndpoints';
import { apiIdSchema, buildApiBody } from '@/services/apiId';
import { createQueryParams } from '@/utils/queryParams';
import type { CourseFormData } from '../schema/course.schema';
import {
  apiCourseListResponseSchema,
  apiCourseResponseSchema,
  apiMentorListResponseSchema,
  apiTotalsResponseSchema,
} from '../schema/coursesApi.schema';
import type {
  ContentTotals,
  CourseDetail,
  CourseFilterParams,
  CourseListItem,
  ListPage,
  MentorOption,
} from '../types/courses.types';

export function getCoursePath(courseId: string) {
  // The id comes from the address bar, so a malformed one is simply a course that doesn't exist.
  if (!apiIdSchema.safeParse(courseId).success) throw new ApiError(404);
  return `${API_ENDPOINTS.COURSES}/${courseId}`;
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

export async function fetchCourse(courseId: string): Promise<CourseDetail> {
  const { data } = apiCourseResponseSchema.parse(await api.get(getCoursePath(courseId)));
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    thumbnailUrl: data.thumbnailUrl || null,
    organizationIds: data.organizationIds ?? [],
    isPublished: Boolean(data.publishedAt),
    updatedAt: data.updatedAt,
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

export function setCoursePublished(courseId: string, published: boolean) {
  return api.patch(getCoursePath(courseId), buildApiBody({ published }));
}
