import { useQuery } from '@tanstack/react-query';
import { fetchAssignments } from '@/services/assignments.http';
import type { AssignmentFilterParams } from '@/types/assignment.types';

const ASSIGNMENT_KEY = ['assignments'];

export function useGetAssignments(filters: AssignmentFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: [...ASSIGNMENT_KEY, 'list', filters],
    queryFn: () => fetchAssignments(filters),
    enabled: isEnabled && filters.organizationId !== '',
  });
}
