import type { StatusPillVariantType } from '@/components/StatusPill';
import type { TableColumn } from '@/components/Table';
import type { InviteStudentFormData } from '../schema/students.schema';
import type { StudentStatus } from '../types/students.types';

export const STUDENTS_QUERY_KEYS = {
  ENROLLED: 'enrolled-students',
  PENDING: 'pending-invitations',
  SESSIONS: 'student-sessions',
} as const;

export const INITIAL_STUDENT_FILTERS = {
  STATUS: 'enrolled' as StudentStatus,
  SEARCH: '',
  COHORT: 'all',
} as const;

export const INITIAL_INVITE_STUDENT_FORM: InviteStudentFormData = {
  email: '',
  organization: '',
  message: '',
};

export const ENROLLED_STUDENT_COLUMNS: TableColumn[] = [
  { key: 'studentId', label: 'Student ID', className: 'w-45.75' },
  { key: 'student', label: 'Student', className: '' },
  { key: 'organization', label: 'Organization Name', className: 'w-49.5' },
  { key: 'actions', label: '', className: 'w-18.25', variant: 'action' },
];

export const PENDING_STUDENT_COLUMNS: TableColumn[] = [
  { key: 'email', label: 'Email', className: '' },
  { key: 'organization', label: 'Organization Name', className: 'w-63' },
  { key: 'invitedDate', label: 'Invited Date', className: 'w-42' },
  { key: 'expiresAt', label: 'Expires At', className: 'w-42' },
  { key: 'acceptedAt', label: 'Accepted At', className: 'w-42' },
  { key: 'actions', label: '', className: 'w-25.25', variant: 'action' },
];

export const LEARNING_STATUSES: StatusPillVariantType[] = ['ongoing', 'published', 'unpublished'];
