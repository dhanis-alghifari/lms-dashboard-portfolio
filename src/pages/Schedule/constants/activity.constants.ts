import type { ActivityKind } from '../types/activity.types';

export const ACTIVITY_KINDS: Record<ActivityKind, { label: string; dot: string }> = {
  liveSession: { label: 'Live Session', dot: 'bg-live-session' },
  assignment: { label: 'Assignment', dot: 'bg-assignment' },
};
