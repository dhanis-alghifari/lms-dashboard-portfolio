import type { QueryParams } from '@/utils/queryParams';

export interface OrganizationItem {
  id: string;
  name: string;
}

export interface Organization extends OrganizationItem {
  createdAt: string;
}

export interface OrganizationFilterParams extends QueryParams {
  offset: number;
  limit: number;
  query?: string;
}
