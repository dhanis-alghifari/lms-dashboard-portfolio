import {
  queryOptions,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { COURSE_QUERY_KEYS } from '../constants/courses.constants';
import {
  createCourse,
  deleteCourse,
  fetchCourse,
  fetchCourses,
  fetchCourseTotals,
  fetchMentors,
  setCoursePublished,
  updateCourse,
} from '../http/courses.http';
import type { CourseFormData } from '../schema/course.schema';
import type { CourseFilterParams, CourseListItem, EditableCourse } from '../types/courses.types';

export function useGetCourses(filters: CourseFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.list(filters),
    queryFn: () => fetchCourses(filters),
    enabled: isEnabled,
  });
}

const courseTotalsOptions = (courseId: string) =>
  queryOptions({
    queryKey: COURSE_QUERY_KEYS.courseTotals(courseId),
    queryFn: () => fetchCourseTotals(courseId),
  });

export function useGetCourseTotals(courseId: string) {
  return useQuery(courseTotalsOptions(courseId));
}

/** Module counts by course id. The course list has no count, so each row asks for its own. */
export function useGetModuleCounts(courses: CourseListItem[]) {
  const results = useQueries({ queries: courses.map(({ id }) => courseTotalsOptions(id)) });
  return new Map(courses.map(({ id }, index) => [id, results[index]]));
}

export function useGetMentors() {
  return useQuery({ queryKey: COURSE_QUERY_KEYS.mentors, queryFn: fetchMentors });
}

export function useSaveCourse(course: EditableCourse | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: CourseFormData) =>
      course ? updateCourse(course, values) : createCourse(values),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.lists }),
        course && queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.detail(course.id) }),
      ]),
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourse,
    onSuccess: (_, courseId) => {
      // An open course page is about to close, so its cache is dropped instead of asked for again.
      queryClient.removeQueries({ queryKey: COURSE_QUERY_KEYS.detail(courseId), type: 'inactive' });
      return queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.lists });
    },
  });
}

export function useGetCourse(courseId: string) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.detail(courseId),
    queryFn: () => fetchCourse(courseId),
  });
}

export function useSetCoursePublished(courseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (published: boolean) => setCoursePublished(courseId, published),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.detail(courseId) }),
        queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.lists }),
      ]),
  });
}
