import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createOrganization,
  fetchOrganizationPage,
  fetchOrganizations,
} from '@/services/organizations.http';
import type { Organization, OrganizationFilterParams } from '@/types/organization.types';

const ORGANIZATION_KEY = ['organizations'];

export function useOrganizations() {
  return useQuery({ queryKey: ['organizations'], queryFn: fetchOrganizations });
}

export function useGetOrganizations(filters: OrganizationFilterParams, isEnabled: boolean) {
  return useQuery({
    queryKey: [...ORGANIZATION_KEY, 'list', filters],
    queryFn: () => fetchOrganizationPage(filters),
    enabled: isEnabled,
  });
}

export function useSaveOrganization(organization: Organization | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => {
      if (organization) throw new Error('Editing organizations is not available yet.');
      return createOrganization(name);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ORGANIZATION_KEY }),
  });
}
