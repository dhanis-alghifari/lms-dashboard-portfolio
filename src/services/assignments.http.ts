import * as z from 'zod';
import type {
  Assignment,
  AssignmentDetail,
  AssignmentFilterParams,
  AssignmentListItem,
} from '@/types/assignment.types';
import { createQueryParams } from '@/utils/queryParams';
import { api } from './api';
import { API_ENDPOINTS } from './apiEndpoints';
import { ApiError } from './apiError';
import { apiIdSchema, buildApiBody } from './apiId';

const assignmentSchema = z.object({
  id: apiIdSchema,
  title: z.string(),
  shortDescription: z.string(),
  dueAt: z.string(),
});

const apiAssignmentListResponseSchema = z.object({
  data: z.array(assignmentSchema),
  meta: z.object({ total: z.number().nonnegative() }),
});

const assignmentItemSchema = assignmentSchema.extend({
  organizationId: apiIdSchema,
  availableAt: z.string(),
  publishedAt: z.string().nullable(),
});

const assignmentListSchema = apiAssignmentListResponseSchema.extend({
  data: z.array(assignmentItemSchema),
});

export async function fetchAssignments(filters: AssignmentFilterParams) {
  const params = createQueryParams({ ...filters });
  const response = await api.get(`${API_ENDPOINTS.ASSIGNMENTS}?${params}`);
  const { data, meta } = assignmentListSchema.parse(response);
  const items: AssignmentListItem[] = data.map(({ publishedAt, ...assignment }) => ({
    ...assignment,
    isPublished: publishedAt !== null,
  }));
  return { items, total: meta.total };
}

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

const assignmentDetailSchema = z.object({
  data: assignmentItemSchema.extend({ longDescription: z.string() }),
});

function getAssignmentPath(assignmentId: string) {
  if (!apiIdSchema.safeParse(assignmentId).success) throw new ApiError(404);
  return `${API_ENDPOINTS.ASSIGNMENTS}/${assignmentId}`;
}

export async function fetchAssignment(assignmentId: string): Promise<AssignmentDetail> {
  const response = await api.get(getAssignmentPath(assignmentId));
  const { publishedAt, ...assignment } = assignmentDetailSchema.parse(response).data;
  return { ...assignment, isPublished: publishedAt !== null };
}

export function setAssignmentPublished(assignmentId: string, published: boolean) {
  return api.patch(getAssignmentPath(assignmentId), buildApiBody({ published }));
}

export type AssignmentInput = Omit<AssignmentDetail, 'id' | 'isPublished'>;

export function createAssignment({ organizationId, ...fields }: AssignmentInput) {
  return api.post(API_ENDPOINTS.ASSIGNMENTS, buildApiBody(fields, { organizationId }));
}

export function updateAssignment(
  id: string,
  { organizationId, ...fields }: Partial<AssignmentInput>
) {
  const body =
    organizationId === undefined ? buildApiBody(fields) : buildApiBody(fields, { organizationId });
  return api.patch(getAssignmentPath(id), body);
}

export function deleteAssignment(id: string) {
  return api.delete(getAssignmentPath(id));
}
