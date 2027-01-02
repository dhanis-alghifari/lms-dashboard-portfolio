import type { TableColumn } from '@/components/Table';

export const ASSIGNMENT_COLUMNS: TableColumn[] = [
  { key: 'title', label: 'Assignment', className: '' },
  { key: 'organization', label: 'Organization', className: 'w-37' },
  { key: 'availableAt', label: 'Available Date', className: 'w-37' },
  { key: 'dueAt', label: 'Due Date', className: 'w-55.5' },
  { key: 'status', label: 'Status', className: 'w-33.25' },
  { key: 'actions', label: '', className: 'w-22.25', variant: 'action' },
];
