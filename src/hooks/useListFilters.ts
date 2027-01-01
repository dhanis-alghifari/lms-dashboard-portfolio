import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { INITIAL_PAGE } from '@/hooks/usePagination';
import { parsePage, parsePageSize } from '@/utils/parsePagination';

type FilterName = 'search' | 'cohort' | 'page' | 'pageSize';

// Search, cohort and pagination live in the URL so a list can be shared and restored with Back.
export function useListFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageSize = parsePageSize(searchParams.get('pageSize'));

  const updateFilters = useCallback(
    (changes: Partial<Record<FilterName, string>>) => {
      setSearchParams(
        (current) => {
          for (const [name, value] of Object.entries(changes)) {
            if (value) current.set(name, value);
            else current.delete(name);
          }
          if (!('page' in changes)) current.set('page', String(INITIAL_PAGE));
          return current;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setSearch = useCallback((search: string) => updateFilters({ search }), [updateFilters]);
  const setCohort = useCallback((cohort: string) => updateFilters({ cohort }), [updateFilters]);
  const setPage = useCallback(
    (page: number) => updateFilters({ page: String(page) }),
    [updateFilters]
  );
  const setPageSize = useCallback(
    (size: number) => updateFilters({ pageSize: String(size) }),
    [updateFilters]
  );

  return {
    search: searchParams.get('search') ?? '',
    cohort: searchParams.get('cohort') ?? '',
    page: parsePage(searchParams.get('page'), pageSize),
    pageSize,
    setSearch,
    setCohort,
    setPage,
    setPageSize,
    updateFilters,
  };
}
