import { cn } from '@/utils/cn';
import type { StatusPillVariantType } from '@/pages/Students/constants/students.constants';

const STATUS_CONFIG = {
  ongoing: {
    pill: 'border-primary/30 bg-primary/10 text-primary',
    dot: 'bg-primary',
    label: 'Ongoing',
  },
  published: {
    pill: 'border-success/30 bg-success/10 text-success',
    dot: 'bg-success',
    label: 'Published',
  },
  unpublished: {
    pill: 'bg-line text-foreground border-line',
    dot: 'bg-foreground',
    label: 'Unpublished',
  },
} as const;

export interface StatusPillProps {
  variant?: StatusPillVariantType;
  className?: string;
}
export function StatusPill({
  variant = 'ongoing',
  className,
}: StatusPillProps) {
  const config = STATUS_CONFIG[variant];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium select-none',
        config.pill,
        className
      )}
    >
      <span className={cn('size-1.5 shrink-0 rounded-full', config.dot)} />
      <span>{config.label}</span>
    </span>
  );
}
