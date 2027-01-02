import { Select } from 'radix-ui';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/icons';
import { PAGE_SIZE_OPTIONS } from '@/hooks/usePagination';
import { getPaginationItems } from './getPaginationItems';

interface PaginationProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: readonly number[];
  className?: string;
}

export function Pagination({
  currentPage,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className={cn('flex h-13.75 w-full items-center justify-between px-5', className)}>
      <PaginationPageSize
        selectedSize={pageSize}
        availableSizes={pageSizeOptions}
        onSizeChange={onPageSizeChange}
      />

      <div className="flex items-center gap-2.5">
        <PaginationRange activePage={currentPage} rowsPerPage={pageSize} totalItems={totalCount} />

        {totalPages > 1 && (
          <PaginationNavigation
            activePage={currentPage}
            pageCount={totalPages}
            onPageSelect={onPageChange}
          />
        )}
      </div>
    </div>
  );
}

interface PaginationPageSizeProps {
  selectedSize: number;
  availableSizes: readonly number[];
  onSizeChange: (size: number) => void;
}

function PaginationPageSize({
  selectedSize,
  availableSizes,
  onSizeChange,
}: PaginationPageSizeProps) {
  function handlePageSizeChange(value: string) {
    onSizeChange(Number(value));
  }

  return (
    <div className="flex items-center gap-2.5">
      <span className="text-muted-foreground text-sm">Rows per page</span>

      <Select.Root value={String(selectedSize)} onValueChange={handlePageSizeChange}>
        <Select.Trigger
          aria-label="Rows per page"
          className="border-input bg-main text-foreground shadow-soft flex h-7 cursor-pointer items-center gap-1 rounded-md border pr-2 pl-2.5 text-xs"
        >
          <Select.Value />
          <Select.Icon className="opacity-60">
            <Icon.ChevronDown />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={4}
            className="border-line bg-main text-foreground z-50 min-w-16 overflow-hidden rounded-md border p-1 shadow-md"
          >
            <Select.Viewport>
              {availableSizes.map((size) => (
                <Select.Item
                  key={size}
                  value={String(size)}
                  className="hover:bg-line text-foreground flex cursor-pointer items-center rounded px-2 py-1 text-xs transition-colors"
                >
                  <Select.ItemText>{size}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

interface PaginationRangeProps {
  activePage: number;
  rowsPerPage: number;
  totalItems: number;
}

function PaginationRange({ activePage, rowsPerPage, totalItems }: PaginationRangeProps) {
  if (totalItems === 0) {
    return <span className="text-muted-foreground text-sm">0 - 0 of 0</span>;
  }

  const firstVisibleItem = (activePage - 1) * rowsPerPage + 1;
  const lastVisibleItem = Math.min(activePage * rowsPerPage, totalItems);

  return (
    <span className="text-muted-foreground text-sm">
      {firstVisibleItem} - {lastVisibleItem} of {totalItems}
    </span>
  );
}

interface PaginationNavigationProps {
  activePage: number;
  pageCount: number;
  onPageSelect: (page: number) => void;
}

function PaginationNavigation({ activePage, pageCount, onPageSelect }: PaginationNavigationProps) {
  const previousButtonDisabled = activePage <= 1;
  const nextButtonDisabled = activePage >= pageCount;
  const paginationItems = getPaginationItems(activePage, pageCount);

  function showPreviousPage() {
    onPageSelect(activePage - 1);
  }

  function showNextPage() {
    onPageSelect(activePage + 1);
  }

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={previousButtonDisabled}
        onClick={showPreviousPage}
        className={cn(
          'text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors',
          'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent'
        )}
      >
        <Icon.ChevronLeft className="size-4" />
      </button>

      {paginationItems.map((item) => {
        const itemIsDots = typeof item === 'string';

        if (itemIsDots) {
          return (
            <span
              key={item}
              className="text-muted-foreground flex size-7 items-center justify-center text-sm font-medium select-none"
            >
              ...
            </span>
          );
        }

        const itemIsCurrentPage = item === activePage;

        return (
          <button
            key={item}
            type="button"
            aria-label={`Page ${item}`}
            aria-current={itemIsCurrentPage ? 'page' : undefined}
            onClick={() => onPageSelect(item)}
            className={cn(
              'flex size-7 cursor-pointer items-center justify-center rounded-md text-sm font-medium transition-colors',
              itemIsCurrentPage
                ? 'bg-surface text-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-line/40'
            )}
          >
            {item}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={nextButtonDisabled}
        onClick={showNextPage}
        className={cn(
          'text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors',
          'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent'
        )}
      >
        <Icon.ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
