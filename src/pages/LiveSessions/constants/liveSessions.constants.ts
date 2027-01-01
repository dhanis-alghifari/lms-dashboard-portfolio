import type { TableColumn } from '@/components/Table';
import type { LiveSessionFormData } from '../schema/liveSession.schema';

export const LIVE_SESSION_COLUMNS: TableColumn[] = [
  { key: 'title', label: 'Title', className: '' },
  { key: 'organization', label: 'Organization', className: 'w-36.5' },
  { key: 'date', label: 'Date', className: 'w-36.5' },
  { key: 'start', label: 'Start (WIB)', className: 'w-36.5' },
  { key: 'end', label: 'End (WIB)', className: 'w-36.5' },
];

export const INITIAL_LIVE_SESSION_FORM: LiveSessionFormData = {
  organizationId: '',
  title: '',
  startAt: '',
  endAt: '',
  description: '',
};
