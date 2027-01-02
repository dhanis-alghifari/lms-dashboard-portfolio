import { skipToken, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { StatusPillVariantType } from '@/components/StatusPill';
import { STUDENTS_QUERY_KEYS } from '../constants/students.constants';
import {
  revokeStudentInvitation,
  fetchEnrolledStudents,
  fetchPendingInvitations,
  fetchStudentSessions,
  sendStudentInvitation,
  updateStudentStatus,
} from '../http/students.http';
import type {
  StudentFilterParams,
  CreateStudentInvitationPayload,
  StudentListItem,
} from '../types/students.types';

export function useGetPendingInvitations(filters: StudentFilterParams, isEnabled: boolean = true) {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.PENDING, filters],
    queryFn: () => fetchPendingInvitations(filters),
    enabled: isEnabled,
  });
}

export function useGetEnrolledStudents(filters: StudentFilterParams, isEnabled: boolean = true) {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.ENROLLED, filters],
    queryFn: () => fetchEnrolledStudents(filters),
    enabled: isEnabled,
  });
}

export function useGetStudentSessions({ id, organizationId }: StudentListItem) {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.SESSIONS, id, organizationId],
    queryFn: organizationId ? () => fetchStudentSessions(id, organizationId) : skipToken,
  });
}

export function useUpdateStudentStatus(studentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (learningStatus: StatusPillVariantType) =>
      updateStudentStatus(studentId, learningStatus),
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.ENROLLED],
      });
    },
  });
}

export function useInviteStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitation: CreateStudentInvitationPayload) => sendStudentInvitation(invitation),
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.PENDING],
      });
    },
  });
}

export function useRevokeInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: revokeStudentInvitation,
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.PENDING],
      });
    },
  });
}
