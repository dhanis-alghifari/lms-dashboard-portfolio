import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { STUDENTS_QUERY_KEYS } from '../constants/students.constants';
import {
  deleteStudentInvitation,
  fetchEnrolledStudents,
  fetchOrganizations,
  fetchPendingInvitations,
  sendStudentInvitation,
  updateStudentStatus,
} from '../http/students.http';
import type {
  StudentFilterParams,
  CreateStudentInvitationPayload,
  UpdateStudentStatusPayload,
} from '../types/students.types';

export function useGetPendingInvitations(
  filters: StudentFilterParams,
  isEnabled: boolean = true,
) {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.PENDING, filters],
    queryFn: () => fetchPendingInvitations(filters),
    enabled: isEnabled,
  });
}

export function useGetEnrolledStudents(
  filters: StudentFilterParams,
  isEnabled: boolean = true,
) {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.ENROLLED, filters],
    queryFn: () => fetchEnrolledStudents(filters),
    enabled: isEnabled,
  });
}

export function useGetOrganizations() {
  return useQuery({
    queryKey: [STUDENTS_QUERY_KEYS.ORGANIZATIONS],
    queryFn: fetchOrganizations,
  });
}

export function useInviteStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitation: CreateStudentInvitationPayload) =>
      sendStudentInvitation(invitation),
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.PENDING],
      });
    },
  });
}

export function useUpdateStudentStatus(studentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateStudentStatusPayload) => updateStudentStatus(studentId, payload),
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.ENROLLED],
      });
    },
  });
}

export function useDeleteInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteStudentInvitation,
    onSuccess() {
      return queryClient.invalidateQueries({
        queryKey: [STUDENTS_QUERY_KEYS.PENDING],
      });
    },
  });
}
