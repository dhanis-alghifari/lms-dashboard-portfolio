import * as z from 'zod';
import type { Assignment } from '@/types/assignment.types';
import { createQueryParams } from '@/utils/queryParams';
import { api } from './api';
import { API_ENDPOINTS } from './apiEndpoints';
import { apiIdSchema } from './apiId';

const apiAssignmentListResponseSchema = z.object({
  data: z.array(
    z.object({
      id: apiIdSchema,
      title: z.string(),
      shortDescription: z.string(),
      dueAt: z.string(),
    })
  ),
  meta: z.object({ total: z.number().nonnegative() }),
});

/** Collects every published assignment of a cohort, because the API can't filter by due date. */
export async function fetchPublishedAssignments(organizationId: string) {
  const assignments: Assignment[] = [];
  while (true) {
    const params = createQueryParams({
      organizationId,
      published: 'true',
      offset: assignments.length,
      limit: 100,
    });
    const response = await api.get(`${API_ENDPOINTS.ASSIGNMENTS}?${params}`);
    const { data, meta } = apiAssignmentListResponseSchema.parse(response);
    assignments.push(...data);
    if (!data.length || assignments.length >= meta.total) return assignments;
  }
}
