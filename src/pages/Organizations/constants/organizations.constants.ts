import type { TableColumn } from '@/components/Table';

export const ORGANIZATION_COLUMNS: TableColumn[] = [
  { key: 'name', label: 'Organization Name', className: '', sortable: true },
  { key: 'createdAt', label: 'Created Date', className: 'w-51.5', sortable: true },
  { key: 'actions', label: '', className: 'w-20.5', variant: 'action' },
];
