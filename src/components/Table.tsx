import type { TableSort } from '@/hooks/useTableSort';
import { cn } from '@/utils/cn';
import { Icon } from './icons';
import { Skeleton } from './Skeleton';

export type TableColumnVariant = 'text' | 'user' | 'action';

export interface TableColumn {
  key: string;
  label: string;
  className: string;
  variant?: TableColumnVariant;
  sortable?: boolean;
}

export interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export function Table({ children, className }: TableProps) {
  return (
    // The bottom line of the last row is transparent, and the card footer draws its own line over it.
    <div className="-mb-px w-full overflow-x-auto">
      <table
        className={cn('w-full table-fixed border-separate border-spacing-0 text-left', className)}
      >
        {children}
      </table>
    </div>
  );
}

export interface TableHeaderProps {
  columns: TableColumn[];
  sort?: TableSort | null;
  onSort?: (key: string) => void;
  className?: string;
}

export function TableHeader({ columns, sort, onSort, className }: TableHeaderProps) {
  return (
    <thead className={cn('bg-surface/40', className)}>
      <tr className="h-10">
        {columns.map((column) => {
          const direction = sort?.key === column.key ? sort.direction : undefined;
          return (
            <TableHead
              key={column.key}
              className={column.className}
              ariaSort={direction && (direction === 'asc' ? 'ascending' : 'descending')}
            >
              {column.sortable && onSort ? (
                <TableSortButton direction={direction} onClick={() => onSort(column.key)}>
                  {column.label}
                </TableSortButton>
              ) : (
                column.label
              )}
            </TableHead>
          );
        })}
      </tr>
    </thead>
  );
}

const SORT_ICONS = { asc: Icon.ArrowUp, desc: Icon.ArrowDown };

interface TableSortButtonProps {
  direction?: TableSort['direction'];
  onClick: () => void;
  children: React.ReactNode;
}

function TableSortButton({ direction, onClick, children }: TableSortButtonProps) {
  const SortIcon = direction ? SORT_ICONS[direction] : Icon.ChevronsUpDown;
  return (
    <button
      type="button"
      onClick={onClick}
      title="Sort the rows on this page"
      className="hover:bg-line focus-visible:outline-primary -mx-2 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 whitespace-nowrap transition-colors focus-visible:outline-2"
    >
      {children}
      <SortIcon className="size-[11.2px] opacity-60" />
    </button>
  );
}

export interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function TableBody({ children, className }: TableBodyProps) {
  return (
    <tbody className={cn('[&>tr:last-child>td]:border-transparent', className)}>{children}</tbody>
  );
}

export interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}

export function TableRow({ children, className }: TableRowProps) {
  return <tr className={cn('hover:bg-line/20 h-16.5 transition-colors', className)}>{children}</tr>;
}

export interface TableHeadProps {
  children?: React.ReactNode;
  className?: string;
  ariaSort?: React.AriaAttributes['aria-sort'];
}

export function TableHead({ children, className, ariaSort }: TableHeadProps) {
  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className={cn(
        'border-line text-foreground overflow-hidden border-r border-b px-4 text-[13px] font-normal first:pl-5 last:border-r-0 last:pr-5',
        className
      )}
    >
      {children}
    </th>
  );
}

export interface TableCellProps {
  children?: React.ReactNode;
  className?: string;
}

export function TableCell({ children, className }: TableCellProps) {
  return (
    <td
      className={cn(
        'border-line text-foreground border-b px-4 text-sm font-normal first:pl-5 last:pr-5',
        className
      )}
    >
      {children}
    </td>
  );
}

export interface TableEmptyProps {
  colSpan: number;
  message?: string;
}

export function TableEmpty({ colSpan, message = 'No data found' }: TableEmptyProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="text-muted-foreground h-32 text-center text-sm font-normal">
        {message}
      </td>
    </tr>
  );
}

function TableSkeletonCell({ variant = 'text' }: { variant?: TableColumnVariant }) {
  if (variant === 'user') {
    return (
      <div className="flex items-center gap-3">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <div className="flex w-full flex-col gap-1.5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
    );
  }
  if (variant === 'action') {
    return (
      <div className="flex justify-end">
        <Skeleton className="size-7 rounded-md" />
      </div>
    );
  }
  return <Skeleton className="h-4 w-3/4 max-w-40" />;
}

export interface TableSkeletonProps {
  columns: TableColumn[];
  rowCount?: number;
}
export function TableSkeleton({ columns, rowCount = 10 }: TableSkeletonProps) {
  const rows = [];
  for (let i = 1; i <= rowCount; i++) {
    const rowId = `table-skeleton-row-${i}`;
    rows.push(
      <TableRow key={rowId}>
        {columns.map((col) => (
          <TableCell key={`${rowId}-${col.key}`} className={col.className}>
            <TableSkeletonCell variant={col.variant} />
          </TableCell>
        ))}
      </TableRow>
    );
  }
  return <>{rows}</>;
}

Table.Header = TableHeader;
Table.Body = TableBody;
Table.Row = TableRow;
Table.Head = TableHead;
Table.Cell = TableCell;
Table.Empty = TableEmpty;
Table.Skeleton = TableSkeleton;
