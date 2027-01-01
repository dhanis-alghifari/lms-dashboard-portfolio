import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { COURSE_QUERY_KEYS } from '../constants/courses.constants';
import {
  createCourse,
  fetchCourse,
  fetchCourses,
  fetchCourseTotals,
  fetchMentors,
  setCoursePublished,
} from '../http/courses.http';
import type { CourseFilterParams } from '../types/courses.types';

export function useGetCourses(filters: CourseFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.list(filters),
    queryFn: () => fetchCourses(filters),
    enabled: isEnabled,
  });
}

export function useGetCourseTotals(courseId: string) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.courseTotals(courseId),
    queryFn: () => fetchCourseTotals(courseId),
  });
}

export function useGetMentors() {
  return useQuery({ queryKey: COURSE_QUERY_KEYS.mentors, queryFn: fetchMentors });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourse,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.lists }),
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
