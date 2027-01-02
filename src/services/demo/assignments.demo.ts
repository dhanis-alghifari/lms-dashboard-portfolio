import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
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

const publishBody = z.object({ published: z.boolean() });

function updatePublication(id: string, body: unknown) {
  const { published } = parseBody(publishBody, body);
  const assignment = findAssignment(id);
  const now = new Date().toISOString();
  assignment.publishedAt = published ? now : null;
  assignment.updatedAt = now;
}

export const assignmentRoutes = [
  route('GET', API_ENDPOINTS.ASSIGNMENTS, ({ query }) => listAssignments(query)),
  route('GET', `${API_ENDPOINTS.ASSIGNMENTS}/:id`, ({ params }) => ({
    data: findAssignment(params[0]),
  })),
  route('PATCH', `${API_ENDPOINTS.ASSIGNMENTS}/:id`, ({ params, body }) =>
    updatePublication(params[0], body)
  ),
];
