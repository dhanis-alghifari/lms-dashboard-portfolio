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
  type ApiCourse,
} from '../schema/coursesApi.schema';
import type {
  ContentTotals,
  CourseDetail,
  CourseFilterParams,
  CourseListItem,
  EditableCourse,
  ListPage,
  MentorOption,
} from '../types/courses.types';

export function getCoursePath(courseId: string) {
  // The id comes from the address bar, so a malformed one is simply a course that doesn't exist.
  if (!apiIdSchema.safeParse(courseId).success) throw new ApiError(404);
  return `${API_ENDPOINTS.COURSES}/${courseId}`;
}

function toCourse(course: ApiCourse) {
  return {
    id: course.id,
    title: course.title,
    description: course.description,
    thumbnailUrl: course.thumbnailUrl || null,
    mentorId: course.mentorId ?? '',
    isPublished: Boolean(course.publishedAt),
  };
}

export async function fetchCourses(filters: CourseFilterParams): Promise<ListPage<CourseListItem>> {
  const response = await api.get(`${API_ENDPOINTS.COURSES}?${createQueryParams(filters)}`);
  const { data, meta } = apiCourseListResponseSchema.parse(response);

  return {
    items: data.map((course) => {
      const organizations = (course.organizationCourses ?? []).flatMap(({ organization }) =>
        organization ? [organization] : []
      );
      return {
        ...toCourse(course),
        organizations,
        organizationIds: organizations.map(({ id }) => id),
      };
    }),
    total: meta.total,
  };
}

export async function fetchCourse(courseId: string): Promise<CourseDetail> {
  const { data } = apiCourseResponseSchema.parse(await api.get(getCoursePath(courseId)));
  return {
    ...toCourse(data),
    organizationIds: data.organizationIds ?? [],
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

export function updateCourse(
  current: EditableCourse,
  { mentorId, organizationIds, thumbnailUrl, ...fields }: CourseFormData
) {
  const hasNewThumbnail = thumbnailUrl !== (current.thumbnailUrl ?? '');
  const body = buildApiBody(
    { ...fields, thumbnailUrl: hasNewThumbnail ? thumbnailUrl : undefined },
    { mentorId, organizationIds }
  );
  return api.patch(getCoursePath(current.id), body);
}

export function deleteCourse(courseId: string) {
  return api.delete(getCoursePath(courseId));
}

export function setCoursePublished(courseId: string, published: boolean) {
  return api.patch(getCoursePath(courseId), buildApiBody({ published }));
}
