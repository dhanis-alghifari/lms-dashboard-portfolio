import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route } from './demoRouter';
import { coursesSeed, type DemoCourse, type DemoModule } from './seed/courses.seed';
import { mentorsSeed } from './seed/mentors.seed';
import { organizationsSeed } from './seed/organizations.seed';

const { COURSES, MENTORS } = API_ENDPOINTS;
const courses = [...coursesSeed];

const requiredText = (label: string) => z.string().trim().min(1, `${label} is required`);

const courseBody = z.object({
  mentorId: z.number(),
  thumbnailUrl: z.string(),
  title: requiredText('title'),
  description: requiredText('description'),
  organizationIds: z.array(z.number()).min(1, 'organizationIds is required'),
});

export function findCourse(courseId: string) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) throw new ApiError(404);
  return course;
}

export function summarize(modules: DemoModule[]) {
  return {
    totalModules: modules.length,
    totalDuration: modules.reduce((total, module) => total + (module.duration ?? 0), 0),
  };
}

// The API sends sections through their own endpoint and omits publishedAt while unpublished.
function toCourseResponse(course: DemoCourse) {
  const { id, mentorId, title, description, thumbnailUrl, createdAt, updatedAt } = course;
  const response = { id, mentorId, title, description, thumbnailUrl, createdAt, updatedAt };
  return course.publishedAt ? { ...response, publishedAt: course.publishedAt } : response;
}

function listCourses(query: URLSearchParams) {
  const rows = courses.filter((course) => matchesText(query, course.title, course.description));
  const { data, meta } = paginate(rows, query);
  return {
    data: data.map((course) => ({
      ...toCourseResponse(course),
      organizationCourses: course.organizationIds.map((id) => ({
        organization: organizationsSeed.find((organization) => organization.id === id),
      })),
    })),
    meta,
  };
}

function createCourse(body: unknown) {
  const { mentorId, organizationIds, ...fields } = parseBody(courseBody, body);
  const now = new Date().toISOString();
  courses.unshift({
    ...fields,
    id: createDemoId(),
    mentorId: String(mentorId),
    organizationIds: organizationIds.map(String),
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
    sections: [],
  });
}

// Like the API, every field is optional and only the ones sent are changed.
const courseChanges = courseBody.extend({ published: z.boolean() }).partial();

function updateCourse(courseId: string, body: unknown) {
  const { published, mentorId, organizationIds, ...fields } = parseBody(courseChanges, body);
  const course = findCourse(courseId);
  const now = new Date().toISOString();
  Object.assign(course, fields, { updatedAt: now });
  if (mentorId !== undefined) course.mentorId = String(mentorId);
  if (organizationIds) course.organizationIds = organizationIds.map(String);
  if (published !== undefined) course.publishedAt = published ? now : null;
}

function deleteCourse(courseId: string) {
  courses.splice(courses.indexOf(findCourse(courseId)), 1);
}

export const courseRoutes = [
  route('GET', MENTORS, ({ query }) => ({ data: paginate(mentorsSeed, query).data })),
  route('GET', COURSES, ({ query }) => listCourses(query)),
  route('POST', COURSES, ({ body }) => createCourse(body)),
  route('GET', `${COURSES}/:courseId`, ({ params }) => {
    const course = findCourse(params[0]);
    return { data: { ...toCourseResponse(course), organizationIds: course.organizationIds } };
  }),
  route('PATCH', `${COURSES}/:courseId`, ({ params, body }) => updateCourse(params[0], body)),
  route('DELETE', `${COURSES}/:courseId`, ({ params }) => deleteCourse(params[0])),
  route('GET', `${COURSES}/:courseId/count`, ({ params }) => ({
    data: summarize(findCourse(params[0]).sections.flatMap((section) => section.modules)),
  })),
];
