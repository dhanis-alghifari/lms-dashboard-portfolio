import { useQuery } from '@tanstack/react-query';
import { fetchOrganizationPage, fetchOrganizations } from '@/services/organizations.http';
import type { OrganizationFilterParams } from '@/types/organization.types';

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
