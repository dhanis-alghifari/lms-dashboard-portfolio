import { api } from '@/services/api';
import { API_ENDPOINTS } from '@/services/apiEndpoints';
import { createQueryParams } from '@/utils/queryParams';
import { INITIAL_STUDENT_FILTERS } from '../constants/students.constants';
import type {
  CreateStudentInvitationPayload,
  OrganizationItem,
  StudentFilterParams,
  StudentInvitationFilterParams,
  StudentInvitationItem,
  StudentListItem,
} from '../types/students.types';
import {
  apiIdSchema,
  apiStudentListResponseSchema,
  apiStudentInvitationListResponseSchema,
  apiOrganizationListResponseSchema,
} from '../schema/studentsApi.schema';

const EMPTY_TABLE_VALUE = '-';

export async function fetchEnrolledStudents(filters: StudentFilterParams) {
  const queryString = createQueryParams(filters);
  const endpoint = `${API_ENDPOINTS.STUDENTS}?${queryString}`;
  const responseData = await api.get(endpoint);
  const response = apiStudentListResponseSchema.parse(responseData);

  const students: StudentListItem[] = (response.data ?? []).map((student) => {
    const fullName = `${student.firstName} ${student.lastName ?? ''}`.trim();
    const firstInitial = student.firstName?.[0] ?? '';
    const lastInitial = student.lastName?.[0] ?? '';
    const initials = `${firstInitial}${lastInitial}`.toUpperCase();

    return {
      id: student.id,
      studentId: student.code ?? EMPTY_TABLE_VALUE,
      name: fullName,
      email: student.email,
      initials,
      avatarUrl: null,
      organizationName: student.organization?.name ?? EMPTY_TABLE_VALUE,
      status: INITIAL_STUDENT_FILTERS.STATUS,
    };
  });

  return {
    items: students,
    total: response.meta?.total ?? 0,
  };
}

export async function fetchPendingInvitations(filters: StudentFilterParams) {
  const invitationFilters: StudentInvitationFilterParams = {
    ...filters,
    status: 'pending',
  };
  const queryString = createQueryParams(invitationFilters);
  const endpoint = `${API_ENDPOINTS.STUDENT_INVITATIONS}?${queryString}`;

  const responseData = await api.get(endpoint);
  const response = apiStudentInvitationListResponseSchema.parse(responseData);

  const invitations: StudentInvitationItem[] = (response.data ?? []).map((invitation) => ({
    id: invitation.id,
    email: invitation.email,
    organizationName: invitation.organization?.name ?? EMPTY_TABLE_VALUE,
    createdAt: invitation.createdAt,
    expiresAt: invitation.expiresAt,
    updatedAt: invitation.updatedAt,
    acceptedAt: invitation.acceptedAt ?? null,
  }));

  return {
    items: invitations,
    total: response.meta?.total ?? 0,
  };
}

export async function fetchOrganizations() {
  const organizations: OrganizationItem[] = [];
  while (true) {
    const params = createQueryParams({ offset: organizations.length, limit: 100 });
    const response = await api.get(API_ENDPOINTS.ORGANIZATIONS + '?' + params);
    const { data, meta } = apiOrganizationListResponseSchema.parse(response);
    organizations.push(...data);
    if (!data.length || organizations.length >= meta.total) return organizations;
  }
}

export function sendStudentInvitation({ organizationId, email }: CreateStudentInvitationPayload) {
  // The API requires a JSON number. Validate decimal digits before inserting them to avoid Number rounding.
  const digits = apiIdSchema.parse(organizationId);
  const body = `{"organizationId":${digits},"email":${JSON.stringify(email)}}`;
  return api.post(API_ENDPOINTS.STUDENT_INVITATIONS, body);
}

export function revokeStudentInvitation(invitationId: string) {
  return api.post(`${API_ENDPOINTS.STUDENT_INVITATIONS}/${apiIdSchema.parse(invitationId)}/revoke`);
}
