export type ActivityKind = 'liveSession' | 'assignment';

export interface Activity {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  at: string;
  session?: { endAt: string; joinUrl: string | null };
}
