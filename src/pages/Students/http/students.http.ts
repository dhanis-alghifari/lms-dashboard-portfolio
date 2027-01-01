import { api } from '@/services/api';
import { API_ENDPOINTS } from '@/services/apiEndpoints';
import { createQueryParams } from '@/utils/queryParams';
import { INITIAL_STUDENT_FILTERS, INITIAL_UPDATE_STATUS_FORM } from '../constants/students.constants';
import type {
  CreateStudentInvitationPayload,
  OrganizationItem,
  StudentFilterParams,
  StudentInvitationFilterParams,
  StudentInvitationItem,
  StudentListItem,
  UpdateStudentStatusPayload,
} from '../types/students.types';
import { apiStudentListResponseSchema, apiStudentInvitationListResponseSchema, apiOrganizationListResponseSchema } from '../schema/studentsApi.schema';

const EMPTY_TABLE_VALUE = '-';

export async function fetchEnrolledStudents(filters: StudentFilterParams) {
  const queryString = createQueryParams(filters);
  const endpoint = `${API_ENDPOINTS.STUDENTS}?${queryString}`;
  const responseData = await api.get(endpoint);
  const response = apiStudentListResponseSchema.parse(responseData);

  const students: StudentListItem[] = (response.data ?? []).map((student) => {
    const fullName = `${student.firstName} ${student.lastName}`.trim();
    const firstInitial = student.firstName?.[0] ?? '';
    const lastInitial = student.lastName?.[0] ?? '';
    const initials = `${firstInitial}${lastInitial}`.toUpperCase();

    return {
      id: student.id,
      studentId: student.code,
      name: fullName,
      email: student.email,
      initials,
      avatarUrl: null,
      organizationName: student.organization?.name ?? EMPTY_TABLE_VALUE,
      status: INITIAL_STUDENT_FILTERS.STATUS,
      progressStatus: student.progressStatus ?? INITIAL_UPDATE_STATUS_FORM.status,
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
    accepted: false,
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
  const responseData = await api.get(API_ENDPOINTS.ORGANIZATIONS);
  const response = apiOrganizationListResponseSchema.parse(responseData);

  const organizations: OrganizationItem[] = response.data ?? [];

  return organizations;
}

export function sendStudentInvitation(invitation: CreateStudentInvitationPayload) {
  return api.post(API_ENDPOINTS.STUDENT_INVITATIONS, invitation);
}

export function updateStudentStatus(studentId: string, payload: UpdateStudentStatusPayload) {
  return api.patch(`${API_ENDPOINTS.STUDENTS}/${studentId}`, payload);
}

export function deleteStudentInvitation(invitationId: string) {
  return api.delete(`${API_ENDPOINTS.STUDENT_INVITATIONS}/${invitationId}`);
}
