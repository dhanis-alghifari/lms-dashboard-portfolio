import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createAssignment,
  deleteAssignment,
  fetchAssignment,
  fetchAssignments,
  setAssignmentPublished,
  updateAssignment,
  type AssignmentInput,
} from '@/services/assignments.http';
import type { AssignmentFilterParams } from '@/types/assignment.types';

const ASSIGNMENT_KEY = ['assignments'];

export function useDeleteAssignment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAssignment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ASSIGNMENT_KEY }),
  });
}

export function useGetAssignments(filters: AssignmentFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: [...ASSIGNMENT_KEY, 'list', filters],
    queryFn: () => fetchAssignments(filters),
    enabled: isEnabled && filters.organizationId !== '',
  });
}

export function useGetAssignment(assignmentId: string) {
  return useQuery({
    queryKey: [...ASSIGNMENT_KEY, 'detail', assignmentId],
    queryFn: () => fetchAssignment(assignmentId),
    enabled: assignmentId !== '',
  });
}

export function useSetAssignmentPublished(assignmentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (published: boolean) => setAssignmentPublished(assignmentId, published),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ASSIGNMENT_KEY }),
  });
}

export function useSaveAssignment(assignmentId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: AssignmentInput) => {
      if (assignmentId) return updateAssignment(assignmentId, values);
      return createAssignment(values);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ASSIGNMENT_KEY }),
  });
}
