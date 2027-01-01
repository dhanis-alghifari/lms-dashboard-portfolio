import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { findCourse, summarize } from './courses.demo';
import { paginate, parseBody, route, type DemoRequest } from './demoRouter';
import type { DemoCourse, DemoModule, DemoSection } from './seed/courses.seed';

const SECTIONS = `${API_ENDPOINTS.COURSES}/:courseId/sections`;
const SECTION = `${SECTIONS}/:section`;
const MODULES = `${SECTION}/modules`;
const MODULE = `${MODULES}/:module`;

const requiredText = (label: string) => z.string().trim().min(1, `${label} is required`);
const sectionBody = z.object({ name: requiredText('name') });
const moduleBody = z.object({
  title: requiredText('title'),
  description: requiredText('description'),
  type: z.literal('video'),
  source: z.literal('youtube_url'),
  assetUrl: z.url(),
});
const moduleChanges = moduleBody.omit({ type: true }).partial();
const moveBody = z.object({ position: z.number().int().positive() });

const now = () => new Date().toISOString();

function getAt<T>(items: T[], position: string): T {
  const item = items[Number(position) - 1];
  if (!item) throw new ApiError(404);
  return item;
}

function removeAt<T>(items: T[], position: string) {
  getAt(items, position);
  items.splice(Number(position) - 1, 1);
}

function move<T>(items: T[], from: string, body: unknown) {
  const { position: to } = parseBody(moveBody, body);
  if (to > items.length) throw new ApiError(400, { position: ['position is out of range'] });
  const item = getAt(items, from);
  items.splice(Number(from) - 1, 1);
  items.splice(to - 1, 0, item);
}

function locate({ params }: DemoRequest) {
  const course = findCourse(params[0]);
  return { course, section: getAt(course.sections, params[1]) };
}

function toSectionResponse(course: DemoCourse, section: DemoSection) {
  const { name, updatedAt } = section;
  return { courseId: course.id, name, updatedAt, position: course.sections.indexOf(section) + 1 };
}

function toModuleResponse(section: DemoSection, module: DemoModule) {
  return { ...module, type: 'video', position: section.modules.indexOf(module) + 1 };
}

function listSections({ params, query }: DemoRequest) {
  const course = findCourse(params[0]);
  const { data, meta } = paginate(course.sections, query);
  return { data: data.map((section) => toSectionResponse(course, section)), meta };
}

function createSection({ params, body }: DemoRequest) {
  const { name } = parseBody(sectionBody, body);
  findCourse(params[0]).sections.push({ name, updatedAt: now(), modules: [] });
}

function updateSection(request: DemoRequest) {
  const { section } = locate(request);
  Object.assign(section, parseBody(sectionBody, request.body), { updatedAt: now() });
}

function listModules(request: DemoRequest) {
  const { section } = locate(request);
  const { data, meta } = paginate(section.modules, request.query);
  return { data: data.map((module) => toModuleResponse(section, module)), meta };
}

function createModule(request: DemoRequest) {
  const { title, description, source, assetUrl } = parseBody(moduleBody, request.body);
  // The real API reads the duration from YouTube. The demo stays offline, so it is unknown here.
  const video = { source, assetUrl, duration: null, isPreparing: false };
  locate(request).section.modules.push({ title, description, ...video, updatedAt: now() });
}

function updateModule(request: DemoRequest) {
  const module = getAt(locate(request).section.modules, request.params[2]);
  const changes = parseBody(moduleChanges, request.body);
  const hasNewVideo = changes.assetUrl !== undefined && changes.assetUrl !== module.assetUrl;
  Object.assign(module, changes, hasNewVideo && { duration: null }, { updatedAt: now() });
}

export const courseContentRoutes = [
  route('GET', SECTIONS, listSections),
  route('POST', SECTIONS, createSection),
  route('GET', SECTION, (request) => {
    const { course, section } = locate(request);
    return { data: toSectionResponse(course, section) };
  }),
  route('PATCH', SECTION, updateSection),
  route('DELETE', SECTION, ({ params }) => removeAt(findCourse(params[0]).sections, params[1])),
  route('POST', `${SECTION}/move`, ({ params, body }) =>
    move(findCourse(params[0]).sections, params[1], body)
  ),
  route('GET', `${SECTION}/count`, (request) => ({
    data: summarize(locate(request).section.modules),
  })),
  route('GET', MODULES, listModules),
  route('POST', MODULES, createModule),
  route('GET', MODULE, (request) => {
    const { section } = locate(request);
    return { data: toModuleResponse(section, getAt(section.modules, request.params[2])) };
  }),
  route('PATCH', MODULE, updateModule),
  route('DELETE', MODULE, (request) =>
    removeAt(locate(request).section.modules, request.params[2])
  ),
  route('POST', `${MODULE}/move`, (request) =>
    move(locate(request).section.modules, request.params[2], request.body)
  ),
];
