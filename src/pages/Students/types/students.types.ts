import type { StatusPillVariantType } from '@/components/StatusPill';
import type { QueryParams } from '@/utils/queryParams';

export type StudentStatus = 'enrolled' | 'pending';

export interface StudentListItem {
  id: string;
  studentId: string;
  name: string;
  email: string;
  initials: string;
  avatarUrl: string | null;
  organizationId: string | null;
  organizationName: string;
  enrolledAt: string | null;
  country: string | null;
  learningStatus: StatusPillVariantType | null;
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
