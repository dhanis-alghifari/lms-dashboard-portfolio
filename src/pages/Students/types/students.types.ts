import type { QueryParams } from '@/utils/queryParams';

export type StudentStatus = 'enrolled' | 'pending';

export interface OrganizationItem {
  id: string;
  name: string;
}

export interface StudentListItem {
  id: string;
  studentId: string;
  name: string;
  email: string;
  initials: string;
  avatarUrl: string | null;
  organizationName: string;
  status: StudentStatus;
}

export interface StudentInvitationItem {
  id: string;
  email: string;
  organizationName: string;
  createdAt: string;
  expiresAt: string;
  updatedAt?: string;
  acceptedAt: string | null;
}

export interface StudentFilterParams extends QueryParams {
  offset: number;
  limit: number;
  query?: string;
  organizationId?: string;
}

export interface StudentInvitationFilterParams extends StudentFilterParams {
  status: 'pending';
}

export interface CreateStudentInvitationPayload {
  organizationId: string;
  email: string;
}
