import { cn } from '@/utils/cn';

const STATUS_CONFIG = {
  ongoing: {
    pill: 'border-[#1c398e] bg-[#162456] text-primary',
    dot: 'bg-primary/75',
    label: 'Ongoing',
  },
  published: {
    pill: 'border-[#0d542b] bg-[#032e15] text-[#00a63e]',
    dot: 'bg-[#00a63e]/75',
    label: 'Published',
  },
  unpublished: {
    pill: 'bg-line text-foreground border-line',
    dot: 'bg-foreground',
    label: 'Unpublished',
  },
} as const;

export type StatusPillVariantType = keyof typeof STATUS_CONFIG;

export interface StatusPillProps {
  variant?: StatusPillVariantType;
  className?: string;
}
export function StatusPill({ variant = 'ongoing', className }: StatusPillProps) {
  const config = STATUS_CONFIG[variant];
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-full border px-2 text-xs font-medium whitespace-nowrap select-none',
        config.pill,
        className
      )}
    >
      <span className={cn('size-1.5 shrink-0 rounded-full', config.dot)} />
      <span>{config.label}</span>
    </span>
  );
}
