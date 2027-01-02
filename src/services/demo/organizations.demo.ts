import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route, type DemoRoute } from './demoRouter';
import { organizationsSeed, type DemoOrganization } from './seed/organizations.seed';

const organizations = [...organizationsSeed];
const organizationBody = z.object({
  name: z.string().trim().min(1, 'Organization name is required'),
});

export function findOrganization(id: string): DemoOrganization | undefined {
  return organizations.find((organization) => organization.id === id);
}

export const organizationRoutes: DemoRoute[] = [
  route('GET', API_ENDPOINTS.ORGANIZATIONS, ({ query }) => {
    const rows = organizations.filter(({ name }) => matchesText(query, name));
    return paginate(rows, query);
  }),
  route('POST', API_ENDPOINTS.ORGANIZATIONS, ({ body }) => {
    const { name } = parseBody(organizationBody, body);
    const now = new Date().toISOString();
    organizations.unshift({ id: createDemoId(), name, createdAt: now, updatedAt: now });
  }),
];
