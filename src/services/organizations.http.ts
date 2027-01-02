import * as z from 'zod';
import type { OrganizationFilterParams, OrganizationItem } from '@/types/organization.types';
import { createQueryParams } from '@/utils/queryParams';
import { api } from './api';
import { API_ENDPOINTS } from './apiEndpoints';
import { apiIdSchema } from './apiId';

export const apiOrganizationItemSchema = z.object({
  id: apiIdSchema,
  name: z.string(),
});

const apiOrganizationListResponseSchema = z.object({
  data: z.array(apiOrganizationItemSchema),
  meta: z.object({ total: z.number().nonnegative() }),
});

export async function fetchOrganizations() {
  const organizations: OrganizationItem[] = [];
  while (true) {
    const params = createQueryParams({ offset: organizations.length, limit: 100 });
    const response = await api.get(`${API_ENDPOINTS.ORGANIZATIONS}?${params}`);
    const { data, meta } = apiOrganizationListResponseSchema.parse(response);
    organizations.push(...data);
    if (!data.length || organizations.length >= meta.total) return organizations;
  }
}

const apiOrganizationPageSchema = apiOrganizationListResponseSchema.extend({
  data: z.array(apiOrganizationItemSchema.extend({ createdAt: z.string() })),
});

export async function fetchOrganizationPage(filters: OrganizationFilterParams) {
  const response = await api.get(`${API_ENDPOINTS.ORGANIZATIONS}?${createQueryParams(filters)}`);
  const { data, meta } = apiOrganizationPageSchema.parse(response);
  return { items: data, total: meta.total };
}

export function createOrganization(name: string): Promise<void> {
  return api.post(API_ENDPOINTS.ORGANIZATIONS, JSON.stringify({ name }));
}

export function updateOrganization(id: string, name: string): Promise<void> {
  return api.patch(`${API_ENDPOINTS.ORGANIZATIONS}/${id}`, JSON.stringify({ name }));
}

export function deleteOrganization(id: string): Promise<void> {
  return api.delete(`${API_ENDPOINTS.ORGANIZATIONS}/${id}`);
}
