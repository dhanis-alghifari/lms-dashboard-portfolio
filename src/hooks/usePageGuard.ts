import { useEffect } from 'react';

interface PageGuardOptions {
  page: number;
  pageSize: number;
  total: number | undefined;
  isFetching: boolean;
  setPage: (page: number) => void;
}

/** Sends the list back to its last valid page when a filter or a removal leaves fewer pages. */
export function usePageGuard({ page, pageSize, total, isFetching, setPage }: PageGuardOptions) {
  const lastPage = Math.max(1, Math.ceil((total ?? 0) / pageSize));
  const isOutOfRange = total !== undefined && page > lastPage;

  useEffect(() => {
    if (isOutOfRange && !isFetching) setPage(lastPage);
  }, [isOutOfRange, isFetching, lastPage, setPage]);

  return isOutOfRange;
}
