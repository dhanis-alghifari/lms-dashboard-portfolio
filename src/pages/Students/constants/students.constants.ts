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
};

export const ENROLLED_STUDENT_COLUMNS: TableColumn[] = [
  { key: 'studentId', label: 'Student ID', className: 'w-45.75' },
  { key: 'student', label: 'Student', className: '' },
  { key: 'organization', label: 'Organization Name', className: 'w-49.5' },
];

export const STUDENT_ACTIONS_COLUMN: TableColumn = {
  key: 'actions',
  label: '',
  className: 'w-20',
  variant: 'action',
};

export const PENDING_STUDENT_COLUMNS: TableColumn[] = [
  { key: 'email', label: 'Email', className: '' },
  { key: 'organization', label: 'Organization Name', className: 'w-60' },
  { key: 'invitedDate', label: 'Invited Date', className: 'w-46' },
  { key: 'expiresAt', label: 'Expires At', className: 'w-46' },
  { key: 'acceptedAt', label: 'Accepted At', className: 'w-41.25' },
  { key: 'actions', label: '', className: 'w-26.25 text-right' },
];
