import { formatModuleCount } from '@/utils/formatDuration';
import type { ContentTotals } from '../types/courses.types';

interface ModuleCountProps {
  totals: { data?: ContentTotals; isLoading: boolean } | undefined;
}

export function ModuleCount({ totals }: ModuleCountProps) {
  if (totals?.isLoading) return <span className="text-muted-foreground">…</span>;
  return <>{totals?.data ? formatModuleCount(totals.data.moduleCount) : '-'}</>;
}
