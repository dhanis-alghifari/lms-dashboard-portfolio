import { API_ENDPOINTS } from '../apiEndpoints';
import { matchesText, paginate, route } from './demoRouter';
import { assignmentsSeed } from './seed/assignments.seed';

function listAssignments(query: URLSearchParams) {
  const published = query.get('published');
  const rows = assignmentsSeed.filter(
    (assignment) =>
      assignment.organizationId === query.get('organizationId') &&
      (!published || published === String(assignment.publishedAt !== null)) &&
      matchesText(query, assignment.title)
  );
  return paginate(rows, query);
}

export const assignmentRoutes = [
  route('GET', API_ENDPOINTS.ASSIGNMENTS, ({ query }) => listAssignments(query)),
];
