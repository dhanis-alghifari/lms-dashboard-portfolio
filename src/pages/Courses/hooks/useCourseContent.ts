import {
  queryOptions,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { COURSE_QUERY_KEYS } from '../constants/courses.constants';
import {
  createModule,
  createSection,
  deleteModule,
  deleteSection,
  fetchModules,
  fetchSection,
  fetchSections,
  fetchSectionTotals,
  moveModule,
  moveSection,
  updateModule,
  updateSection,
} from '../http/courseContent.http';
import type { ModuleFormData, SectionFormData } from '../schema/content.schema';
import type {
  CourseModule,
  CourseSection,
  PageParams,
  SectionAddress,
} from '../types/courses.types';

export function useGetSections(courseId: string, page: PageParams) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.sections(courseId, page),
    queryFn: () => fetchSections(courseId, page),
  });
}

export function useGetSection(address: SectionAddress) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.section(address),
    queryFn: () => fetchSection(address),
  });
}

const sectionTotalsOptions = (address: SectionAddress) =>
  queryOptions({
    queryKey: COURSE_QUERY_KEYS.sectionTotals(address),
    queryFn: () => fetchSectionTotals(address),
  });

export function useGetSectionTotals(address: SectionAddress) {
  return useQuery(sectionTotalsOptions(address));
}

/** Module counts by section position. */
export function useGetSectionModuleCounts(courseId: string, sections: CourseSection[]) {
  const results = useQueries({
    queries: sections.map(({ position }) =>
      sectionTotalsOptions({ courseId, sectionPosition: position })
    ),
  });
  return new Map(sections.map(({ position }, index) => [position, results[index]]));
}

export function useGetModules(address: SectionAddress, page: PageParams) {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.modules(address, page),
    queryFn: () => fetchModules(address, page),
  });
}

function useRefreshCourse(courseId: string) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: COURSE_QUERY_KEYS.detail(courseId) });
}

export function useSaveSection(courseId: string, section: CourseSection | null) {
  return useMutation({
    mutationFn: (values: SectionFormData) =>
      section
        ? updateSection({ courseId, sectionPosition: section.position }, values)
        : createSection(courseId, values),
    onSuccess: useRefreshCourse(courseId),
  });
}

export function useMoveSection(courseId: string) {
  return useMutation({
    mutationFn: ({ from, to }: { from: number; to: number }) =>
      moveSection({ courseId, sectionPosition: from }, to),
    onSettled: useRefreshCourse(courseId),
  });
}

export function useDeleteSection(courseId: string) {
  return useMutation({
    mutationFn: (section: CourseSection) =>
      deleteSection({ courseId, sectionPosition: section.position }, section.name),
    onSuccess: useRefreshCourse(courseId),
  });
}

/** For the section's own page, which closes right after. Dropping the cache instead of
 * refreshing it avoids asking for a section that no longer exists. */
export function useDeleteOpenSection(courseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (section: CourseSection) =>
      deleteSection({ courseId, sectionPosition: section.position }, section.name),
    onSuccess: () =>
      queryClient.removeQueries({
        queryKey: COURSE_QUERY_KEYS.detail(courseId),
        type: 'inactive',
      }),
  });
}

export function useSaveModule(address: SectionAddress, module: CourseModule | null) {
  return useMutation({
    mutationFn: (values: ModuleFormData) =>
      module
        ? updateModule({ ...address, modulePosition: module.position }, module, values)
        : createModule(address, values),
    onSuccess: useRefreshCourse(address.courseId),
  });
}

export function useMoveModule(address: SectionAddress) {
  return useMutation({
    mutationFn: ({ from, to }: { from: number; to: number }) =>
      moveModule({ ...address, modulePosition: from }, to),
    onSettled: useRefreshCourse(address.courseId),
  });
}

export function useDeleteModule(address: SectionAddress) {
  return useMutation({
    mutationFn: (module: CourseModule) =>
      deleteModule({ ...address, modulePosition: module.position }, module.title),
    onSuccess: useRefreshCourse(address.courseId),
  });
}
