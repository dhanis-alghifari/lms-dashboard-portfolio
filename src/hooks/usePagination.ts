import { useState } from 'react';

export const INITIAL_PAGE = 1;
export const INITIAL_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS: number[] = [10, 20, 50, 100];

export function usePagination(
  initialPage: number = INITIAL_PAGE,
  initialPageSize: number = INITIAL_PAGE_SIZE
) {
  const [page, setPage] = useState<number>(initialPage);
  const [pageSize, setPageSize] = useState<number>(initialPageSize);

  const offset = (page - 1) * pageSize;
  const limit = pageSize;

  function resetPage() {
    setPage(INITIAL_PAGE);
  }

  return {
    page,
    setPage,
    pageSize,
    setPageSize,
    offset,
    limit,
    resetPage,
  };
}
