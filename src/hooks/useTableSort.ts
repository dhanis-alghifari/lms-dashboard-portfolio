import { useState } from 'react';

export interface TableSort {
  key: string;
  direction: 'asc' | 'desc';
}

type SortValues<Row> = Record<string, (row: Row) => string | number>;

function compareValues(a: string | number, b: string | number) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'en', { numeric: true, sensitivity: 'base' });
}

export function useTableSort<Row>(
  rows: Row[],
  sortValues: SortValues<Row>,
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
