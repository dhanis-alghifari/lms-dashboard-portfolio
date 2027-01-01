import type { QueryParams } from '@/utils/queryParams';
import type { StatusPillVariantType } from '../constants/students.constants';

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
  progressStatus: StatusPillVariantType;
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
  accepted: false;
}

export interface CreateStudentInvitationPayload {
  organizationId: number;
  email: string;
}

export interface UpdateStudentStatusPayload {
  status: StatusPillVariantType;
}
