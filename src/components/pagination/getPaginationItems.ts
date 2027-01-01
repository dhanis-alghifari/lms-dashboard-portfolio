type PaginationItem = number | 'dots-left' | 'dots-right';

const FIRST_PAGE = 1;
const VISIBLE_PAGE_COUNT = 5;
const SIDE_PAGE_COUNT = 2;

const LEFT_DOTS = 'dots-left';
const RIGHT_DOTS = 'dots-right';

function createPageNumbers(firstPage: number, lastPage: number): number[] {
  const pageNumbers: number[] = [];

  for (let pageNumber = firstPage; pageNumber <= lastPage; pageNumber++) {
    pageNumbers.push(pageNumber);
  }

  return pageNumbers;
}

export function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  const canShowAllPages = totalPages <= VISIBLE_PAGE_COUNT;

  if (canShowAllPages) {
    return createPageNumbers(FIRST_PAGE, totalPages);
  }

  const startBoundary = FIRST_PAGE + SIDE_PAGE_COUNT;

  const isNearStart = currentPage <= startBoundary;

  if (isNearStart) {
    return [...createPageNumbers(FIRST_PAGE, VISIBLE_PAGE_COUNT), RIGHT_DOTS];
  }

  const endBoundary = totalPages - SIDE_PAGE_COUNT;

  const isNearEnd = currentPage >= endBoundary;

  if (isNearEnd) {
    const firstVisiblePage = totalPages - VISIBLE_PAGE_COUNT + 1;

    return [LEFT_DOTS, ...createPageNumbers(firstVisiblePage, totalPages)];
  }

  const firstVisiblePage = currentPage - SIDE_PAGE_COUNT;

  const lastVisiblePage = currentPage + SIDE_PAGE_COUNT;

  return [LEFT_DOTS, ...createPageNumbers(firstVisiblePage, lastVisiblePage), RIGHT_DOTS];
}
