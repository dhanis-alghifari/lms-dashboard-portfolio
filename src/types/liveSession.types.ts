export interface LiveSession {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  startAt: string;
  endAt: string;
  joinUrl: string | null;
}

export type LiveSessionFilterParams = {
  organizationId: string;
  offset: number;
  limit: number;
  query?: string;
  startAtFrom?: string;
  startAtTo?: string;
};

export interface NewLiveSession {
  organizationId: string;
  title: string;
  description: string;
  startAt: string;
  endAt: string;
}
