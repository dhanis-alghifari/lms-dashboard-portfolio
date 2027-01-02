import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createAssignment,
  fetchAssignment,
  fetchAssignments,
  setAssignmentPublished,
} from '@/services/assignments.http';
import type { AssignmentFilterParams } from '@/types/assignment.types';

const ASSIGNMENT_KEY = ['assignments'];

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
  });
}

export function useSetAssignmentPublished(assignmentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (published: boolean) => setAssignmentPublished(assignmentId, published),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ASSIGNMENT_KEY }),
  });
}

export function useSaveAssignment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAssignment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ASSIGNMENT_KEY }),
  });
}
