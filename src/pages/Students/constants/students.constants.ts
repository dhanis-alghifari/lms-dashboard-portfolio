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
  { key: 'studentId', label: 'Student ID', className: 'w-45.75', sortable: true },
  { key: 'student', label: 'Student', className: '', sortable: true },
  { key: 'organization', label: 'Organization Name', className: 'w-49.5', sortable: true },
  { key: 'actions', label: '', className: 'w-18.25', variant: 'action' },
];

export const PENDING_STUDENT_COLUMNS: TableColumn[] = [
  { key: 'email', label: 'Email', className: '', sortable: true },
  { key: 'organization', label: 'Organization Name', className: 'w-63', sortable: true },
  { key: 'invitedDate', label: 'Invited Date', className: 'w-42', sortable: true },
  { key: 'expiresAt', label: 'Expires At', className: 'w-42', sortable: true },
  { key: 'acceptedAt', label: 'Accepted At', className: 'w-42', sortable: true },
  { key: 'actions', label: '', className: 'w-25.25', variant: 'action' },
];

export const LEARNING_STATUSES: StatusPillVariantType[] = ['ongoing', 'published', 'unpublished'];
