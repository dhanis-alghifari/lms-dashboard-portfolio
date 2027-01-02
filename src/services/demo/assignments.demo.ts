import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { findOrganization } from './organizations.demo';
import { matchesText, paginate, parseBody, route } from './demoRouter';
import { assignmentsSeed } from './seed/assignments.seed';

const assignments = assignmentsSeed.map((assignment) => ({ ...assignment }));

function findAssignment(id: string) {
  const assignment = assignments.find((item) => item.id === id);
  if (!assignment) throw new ApiError(404);
  return assignment;
}

function listAssignments(query: URLSearchParams) {
  const organizationId = query.get('organizationId');
  if (!organizationId) throw new ApiError(400);
  const published = query.get('published');
  const rows = assignments.filter(
    (assignment) =>
      assignment.organizationId === organizationId &&
      (!published || published === String(assignment.publishedAt !== null)) &&
      matchesText(query, assignment.title)
  );
  return paginate(rows, query);
}

const assignmentFields = z.strictObject({
  organizationId: z
    .number()
    .int()
    .positive()
    .transform(String)
    .refine((id) => Boolean(findOrganization(id))),
  title: z.string().trim().min(1),
  shortDescription: z.string().trim().min(1),
  longDescription: z.string().trim().min(1),
  availableAt: z.iso.datetime(),
  dueAt: z.iso.datetime(),
});

const assignmentBody = assignmentFields.refine(
  ({ availableAt, dueAt }) => Date.parse(dueAt) > Date.parse(availableAt),
  {
    path: ['dueAt'],
  }
);

function createAssignment(body: unknown) {
  const now = new Date().toISOString();
  assignments.unshift({
    ...parseBody(assignmentBody, body),
    id: createDemoId(),
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
  });
}

const updateBody = assignmentFields.partial().extend({ published: z.boolean().optional() });

function updateAssignment(id: string, body: unknown) {
  const assignment = findAssignment(id);
  const { published, ...fields } = parseBody(updateBody, body);
  const availableAt = fields.availableAt ?? assignment.availableAt;
  const dueAt = fields.dueAt ?? assignment.dueAt;
  if (Date.parse(dueAt) <= Date.parse(availableAt)) throw new ApiError(400);
  const now = new Date().toISOString();
  if (published !== undefined) assignment.publishedAt = published ? now : null;
  Object.assign(assignment, fields, { updatedAt: now });
}

export const assignmentRoutes = [
  route('POST', API_ENDPOINTS.ASSIGNMENTS, ({ body }) => createAssignment(body)),
  route('GET', API_ENDPOINTS.ASSIGNMENTS, ({ query }) => listAssignments(query)),
  route('GET', `${API_ENDPOINTS.ASSIGNMENTS}/:id`, ({ params }) => ({
    data: findAssignment(params[0]),
  })),
  route('PATCH', `${API_ENDPOINTS.ASSIGNMENTS}/:id`, ({ params, body }) =>
    updateAssignment(params[0], body)
  ),
  route('DELETE', `${API_ENDPOINTS.ASSIGNMENTS}/:id`, ({ params }) => {
    const assignment = findAssignment(params[0]);
    assignments.splice(assignments.indexOf(assignment), 1);
  }),
];
