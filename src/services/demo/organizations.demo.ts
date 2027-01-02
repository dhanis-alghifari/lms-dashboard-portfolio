import { API_ENDPOINTS } from '../apiEndpoints';
import { matchesText, paginate, route, type DemoRoute } from './demoRouter';
import { organizationsSeed, type DemoOrganization } from './seed/organizations.seed';

const organizations = [...organizationsSeed];

export function findOrganization(id: string): DemoOrganization | undefined {
  return organizations.find((organization) => organization.id === id);
}

export const organizationRoutes: DemoRoute[] = [
  route('GET', API_ENDPOINTS.ORGANIZATIONS, ({ query }) => {
    const rows = organizations.filter(({ name }) => matchesText(query, name));
    return paginate(rows, query);
  }),
];
