import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createOrganization,
  deleteOrganization,
  fetchOrganizationPage,
  fetchOrganizations,
  updateOrganization,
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

function useRefreshOrganizations() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ORGANIZATION_KEY }),
      queryClient.invalidateQueries({ queryKey: ['courses', 'list'] }),
    ]);
}

export function useSaveOrganization(organization: Organization | null) {
  const refreshOrganizations = useRefreshOrganizations();
  return useMutation({
    mutationFn: (name: string) => {
      if (organization) return updateOrganization(organization.id, name);
      return createOrganization(name);
    },
    onSuccess: refreshOrganizations,
  });
}

export function useDeleteOrganization() {
  const refreshOrganizations = useRefreshOrganizations();
  return useMutation({
    mutationFn: deleteOrganization,
    onSuccess: refreshOrganizations,
  });
}
