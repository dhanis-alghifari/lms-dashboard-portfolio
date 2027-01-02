import { cn } from '@/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'bg-line text-foreground inline-flex h-7 items-center rounded-full border border-transparent px-2 text-xs font-medium whitespace-nowrap',
        className
      )}
    >
      {children}
    </span>
  );
}
