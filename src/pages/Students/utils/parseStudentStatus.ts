import { INITIAL_STUDENT_FILTERS } from '../constants/students.constants';
import type { StudentStatus } from '../types/students.types';

export function parseStudentStatus(statusParam: string | null): StudentStatus {
  const isValidStatus = statusParam === 'enrolled' || statusParam === 'pending';

  if (isValidStatus) {
    return statusParam;
  }

  return INITIAL_STUDENT_FILTERS.STATUS;
}
