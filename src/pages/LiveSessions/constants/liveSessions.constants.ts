import type { TableColumn } from '@/components/Table';
import type { LiveSessionFormData } from '../schema/liveSession.schema';

export const LIVE_SESSION_COLUMNS: TableColumn[] = [
  { key: 'title', label: 'Title', className: '', sortable: true },
  { key: 'organization', label: 'Organization', className: 'w-36.5', sortable: true },
  { key: 'date', label: 'Date', className: 'w-36.5', sortable: true },
  { key: 'start', label: 'Start', className: 'w-36.5', sortable: true },
  { key: 'end', label: 'End', className: 'w-36.5', sortable: true },
  { key: 'actions', label: '', className: 'w-22', variant: 'action' },
];

export const INITIAL_LIVE_SESSION_FORM: LiveSessionFormData = {
  organizationId: '',
  title: '',
  startAt: '',
  endAt: '',
  description: '',
};
