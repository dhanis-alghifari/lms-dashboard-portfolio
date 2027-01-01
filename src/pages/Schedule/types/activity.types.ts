export type ActivityKind = 'liveSession' | 'assignment';

/** Something that happens on a day of the schedule. */
export interface Activity {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  /** When a live session starts, or when an assignment is due. */
  at: string;
  session?: { endAt: string; joinUrl: string | null };
}
