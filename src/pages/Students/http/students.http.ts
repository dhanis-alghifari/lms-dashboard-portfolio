import { api } from '@/services/api';
import { API_ENDPOINTS } from '@/services/apiEndpoints';
import { apiIdSchema, buildApiBody } from '@/services/apiId';
import { createQueryParams } from '@/utils/queryParams';
import { INITIAL_STUDENT_FILTERS } from '../constants/students.constants';
import type {
  CreateStudentInvitationPayload,
  StudentFilterParams,
  StudentInvitationFilterParams,
  StudentInvitationItem,
  StudentListItem,
} from '../types/students.types';
import {
  apiStudentListResponseSchema,
  apiStudentInvitationListResponseSchema,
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

export function sendStudentInvitation({ organizationId, email }: CreateStudentInvitationPayload) {
  return api.post(API_ENDPOINTS.STUDENT_INVITATIONS, buildApiBody({ email }, { organizationId }));
}

export function revokeStudentInvitation(invitationId: string) {
  return api.post(`${API_ENDPOINTS.STUDENT_INVITATIONS}/${apiIdSchema.parse(invitationId)}/revoke`);
}
