export interface Assignment {
  id: string;
  title: string;
  shortDescription: string;
  dueAt: string;
}

export interface AssignmentListItem extends Assignment {
  organizationId: string;
  availableAt: string;
  isPublished: boolean;
}

export interface AssignmentDetail extends AssignmentListItem {
  longDescription: string;
}

export interface AssignmentFilterParams {
  organizationId: string;
  offset: number;
  limit: number;
  query?: string;
}
