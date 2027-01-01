import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { INITIAL_PAGE, INITIAL_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/hooks/usePagination';
import { INITIAL_STUDENT_FILTERS } from '../constants/students.constants';
import { parseStudentStatus } from '../utils/parseStudentStatus';
import type { StudentStatus } from '../types/students.types';

export function parsePage(value: string | null, pageSize = INITIAL_PAGE_SIZE): number {
  const page = Number(value);
  if (Number.isSafeInteger(page) && page >= INITIAL_PAGE && Number.isSafeInteger(page * pageSize)) {
    return page;
  }
  return INITIAL_PAGE;
}

export function parsePageSize(value: string | null): number {
  const size = Number(value);
  if (PAGE_SIZE_OPTIONS.includes(size)) {
    return size;
  }
  return INITIAL_PAGE_SIZE;
}

export function useStudentsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const statusParam = searchParams.get('status');
  const currentStatus = parseStudentStatus(statusParam);

  const searchQuery = searchParams.get('search') || INITIAL_STUDENT_FILTERS.SEARCH;
  const selectedCohort = searchParams.get('cohort') || INITIAL_STUDENT_FILTERS.COHORT;
  const pageSize = parsePageSize(searchParams.get('pageSize'));
  const currentPage = parsePage(searchParams.get('page'), pageSize);

  const setStatus = useCallback(
    (status: StudentStatus, clearFilters = false) => {
      setSearchParams(
        (prev) => {
          if (clearFilters) {
            prev.delete('search');
            prev.delete('cohort');
          }
          prev.set('status', status);
          prev.set('page', String(INITIAL_PAGE));
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setSearch = useCallback(
    (search: string) => {
      setSearchParams(
        (prev) => {
          if (search) {
            prev.set('search', search);
          } else {
            prev.delete('search');
          }
          prev.set('page', String(INITIAL_PAGE));
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setCohort = useCallback(
    (cohort: string) => {
      setSearchParams(
        (prev) => {
          if (cohort && cohort !== 'all') {
            prev.set('cohort', cohort);
          } else {
            prev.delete('cohort');
          }
          prev.set('page', String(INITIAL_PAGE));
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setPage = useCallback(
    (page: number) => {
      setSearchParams(
        (prev) => {
          prev.set('page', String(page));
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setPageSize = useCallback(
    (pageSize: number) => {
      setSearchParams(
        (prev) => {
          prev.set('pageSize', String(pageSize));
          prev.set('page', String(INITIAL_PAGE));
          return prev;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        prev.delete('search');
        prev.delete('cohort');
        prev.set('page', String(INITIAL_PAGE));
        return prev;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  return {
    currentStatus,
    searchQuery,
    selectedCohort,
    currentPage,
    pageSize,
    setStatus,
    setSearch,
    setCohort,
    setPage,
    setPageSize,
    resetFilters,
  };
}
