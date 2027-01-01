import { api } from '@/services/api';
import { ApiError } from '@/services/apiError';
import { buildApiBody } from '@/services/apiId';
import { createQueryParams } from '@/utils/queryParams';
import { toYouTubeWatchUrl } from '@/utils/youtube';
import type { ModuleFormData, SectionFormData } from '../schema/content.schema';
import {
  apiModuleListResponseSchema,
  apiModuleResponseSchema,
  apiSectionListResponseSchema,
  apiSectionResponseSchema,
} from '../schema/coursesApi.schema';
import type {
  CourseModule,
  CourseSection,
  ListPage,
  ModuleAddress,
  PageParams,
  SectionAddress,
} from '../types/courses.types';
import { fetchTotals, getCoursePath } from './courses.http';

function getSectionPath({ courseId, sectionPosition }: SectionAddress) {
  if (!Number.isSafeInteger(sectionPosition) || sectionPosition < 1) throw new ApiError(404);
  return `${getCoursePath(courseId)}/sections/${sectionPosition}`;
}

function getModulePath(address: ModuleAddress) {
  return `${getSectionPath(address)}/modules/${address.modulePosition}`;
}

export async function fetchSections(
  courseId: string,
  page: PageParams
): Promise<ListPage<CourseSection>> {
  const response = await api.get(`${getCoursePath(courseId)}/sections?${createQueryParams(page)}`);
  const { data, meta } = apiSectionListResponseSchema.parse(response);
  return { items: data, total: meta.total };
}

export async function fetchSection(address: SectionAddress): Promise<CourseSection> {
  return apiSectionResponseSchema.parse(await api.get(getSectionPath(address))).data;
}

export function fetchSectionTotals(address: SectionAddress) {
  return fetchTotals(getSectionPath(address));
}

export function createSection(courseId: string, { name }: SectionFormData) {
  return api.post(`${getCoursePath(courseId)}/sections`, buildApiBody({ name }));
}

export function updateSection(address: SectionAddress, { name }: SectionFormData) {
  return api.patch(getSectionPath(address), buildApiBody({ name }));
}

export function moveSection(address: SectionAddress, position: number) {
  return api.post(`${getSectionPath(address)}/move`, buildApiBody({ position }));
}

// Positions shift when another admin edits the course. Checking the name first avoids
// deleting whichever item now sits at the old position.
export async function deleteSection(address: SectionAddress, expectedName: string) {
  const section = await fetchSection(address);
  if (section.name !== expectedName) throw new ApiError(409);
  await api.delete(getSectionPath(address));
}

export async function fetchModules(
  address: SectionAddress,
  page: PageParams
): Promise<ListPage<CourseModule>> {
  const response = await api.get(`${getSectionPath(address)}/modules?${createQueryParams(page)}`);
  const { data, meta } = apiModuleListResponseSchema.parse(response);
  return {
    items: data.map(({ assetUrl, duration, ...module }) => ({
      ...module,
      videoUrl: assetUrl,
      durationSeconds: duration,
    })),
    total: meta.total,
  };
}

export function createModule(address: SectionAddress, module: ModuleFormData) {
  const body = buildApiBody({
    title: module.title,
    description: module.description,
    type: 'video',
    source: 'youtube_url',
    assetUrl: toYouTubeWatchUrl(module.assetUrl),
  });
  return api.post(`${getSectionPath(address)}/modules`, body);
}

export function updateModule(
  address: ModuleAddress,
  current: CourseModule,
  { title, description, assetUrl }: ModuleFormData
) {
  const nextUrl = current.source === 'youtube_url' ? toYouTubeWatchUrl(assetUrl) : null;
  const hasNewVideo = nextUrl !== null && nextUrl !== current.videoUrl;
  const body = buildApiBody({
    title,
    description,
    // The API reads the video again only when the link really changes.
    ...(hasNewVideo ? { source: 'youtube_url', assetUrl: nextUrl } : {}),
  });
  return api.patch(getModulePath(address), body);
}

export function moveModule(address: ModuleAddress, position: number) {
  return api.post(`${getModulePath(address)}/move`, buildApiBody({ position }));
}

export async function deleteModule(address: ModuleAddress, expectedTitle: string) {
  const response = apiModuleResponseSchema.parse(await api.get(getModulePath(address)));
  if (response.data.title !== expectedTitle) throw new ApiError(409);
  await api.delete(getModulePath(address));
}
