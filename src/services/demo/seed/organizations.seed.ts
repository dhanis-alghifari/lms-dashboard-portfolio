export interface DemoOrganization {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export const organizationsSeed: DemoOrganization[] = [
  {
    id: '1',
    name: 'Cohort 1',
    createdAt: '2025-11-19T00:00:00.000Z',
    updatedAt: '2025-11-19T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'Cohort 2',
    createdAt: '2026-03-25T00:00:00.000Z',
    updatedAt: '2026-03-25T00:00:00.000Z',
  },
  {
    id: '3',
    name: 'Cohort 3',
    createdAt: '2026-06-10T00:00:00.000Z',
    updatedAt: '2026-06-10T00:00:00.000Z',
  },
];
