import { INITIAL_PAGE, INITIAL_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/hooks/usePagination';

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
