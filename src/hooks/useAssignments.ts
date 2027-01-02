import { useQuery } from '@tanstack/react-query';
import { fetchAssignment, fetchAssignments } from '@/services/assignments.http';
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
