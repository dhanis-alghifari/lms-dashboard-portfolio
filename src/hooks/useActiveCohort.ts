import { useOrganizations } from './useOrganizations';

export function useActiveCohort(requestedId: string) {
  const { data: cohorts = [], isLoading, isError, refetch } = useOrganizations();
  const active = cohorts.find(({ id }) => id === requestedId) ?? cohorts[0];

  return { cohorts, cohortId: active?.id ?? '', isLoading, isError, refetch };
}
