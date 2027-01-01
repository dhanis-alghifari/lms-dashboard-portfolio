import { useState } from 'react';

export interface TableSort {
  key: string;
  direction: 'asc' | 'desc';
}

type SortValues<T> = Record<string, (row: T) => string | number>;

function compareValues(a: string | number, b: string | number) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'en', { numeric: true, sensitivity: 'base' });
}

/** Sorts the rows of the open page. The API pages its lists without a sort option, so rows on
 * other pages keep their place. A third click on a column brings the original order back. */
export function useTableSort<T>(
  rows: T[],
  sortValues: SortValues<T>,
  initialSort: TableSort | null = null
) {
  const [sort, setSort] = useState(initialSort);

  const toggleSort = (key: string) => {
    if (sort?.key !== key) setSort({ key, direction: 'asc' });
    else if (sort.direction === 'asc') setSort({ key, direction: 'desc' });
    else setSort(initialSort);
  };

  if (!sort) return { sortedRows: rows, sort, toggleSort };

  const getValue = sortValues[sort.key];
  const order = sort.direction === 'asc' ? 1 : -1;
  const sortedRows = [...rows].sort((a, b) => order * compareValues(getValue(a), getValue(b)));
  return { sortedRows, sort, toggleSort };
}
