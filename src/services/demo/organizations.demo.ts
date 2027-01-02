import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route, type DemoRoute } from './demoRouter';
import { organizationsSeed, type DemoOrganization } from './seed/organizations.seed';

const organizations = [...organizationsSeed];
const organizationBody = z.object({
  name: z.string().trim().min(1, 'Organization name is required'),
});

function parseOrganizationName(body: unknown, currentId?: string) {
  const { name } = parseBody(organizationBody, body);
  const isTaken = organizations.some(
    (item) => item.id !== currentId && item.name.toLowerCase() === name.toLowerCase()
  );
  if (isTaken) throw new ApiError(409);
  return name;
}

export function findOrganization(id: string): DemoOrganization | undefined {
  return organizations.find((organization) => organization.id === id);
}

export const organizationRoutes: DemoRoute[] = [
  route('GET', API_ENDPOINTS.ORGANIZATIONS, ({ query }) => {
    const rows = organizations.filter(({ name }) => matchesText(query, name));
    return paginate(rows, query);
  }),
  route('POST', API_ENDPOINTS.ORGANIZATIONS, ({ body }) => {
    const name = parseOrganizationName(body);
    const now = new Date().toISOString();
    organizations.unshift({ id: createDemoId(), name, createdAt: now, updatedAt: now });
  }),
  route('PATCH', `${API_ENDPOINTS.ORGANIZATIONS}/:id`, ({ params: [id], body }) => {
    const organization = findOrganization(id);
    if (!organization) throw new ApiError(404);
    organization.name = parseOrganizationName(body, id);
    organization.updatedAt = new Date().toISOString();
  }),
  route('DELETE', `${API_ENDPOINTS.ORGANIZATIONS}/:id`, ({ params: [id] }) => {
    const index = organizations.findIndex((organization) => organization.id === id);
    if (index === -1) throw new ApiError(404);
    organizations.splice(index, 1);
  }),
];
